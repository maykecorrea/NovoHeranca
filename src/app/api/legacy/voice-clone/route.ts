import { NextRequest, NextResponse } from 'next/server';
import { cloneVoiceFromBuffers, resolveElevenLabsApiKey } from '@/lib/legacy/elevenlabs-service';
import {
  compileRelativeSeed,
  extractPersonaProfileWithAI,
  stripCalibrationBoilerplate,
  transcribeAudioBufferWithGroq,
} from '@/lib/legacy/ai-service';
import type { DigitalClone } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const relativeJson = String(formData.get('relative') || '{}');
    const settingsJson = String(formData.get('settings') || '{}');
    const elevenlabsKeyOverride = String(formData.get('elevenlabsKey') || '');

    const relative: Partial<DigitalClone> = JSON.parse(relativeJson);
    const settings = JSON.parse(settingsJson);

    const uploadedFiles = formData.getAll('voiceFiles') as File[];
    const fileBuffers: Array<{ buffer: Buffer; filename: string; mimeType: string }> = [];

    for (const file of uploadedFiles) {
      if (file && typeof file.arrayBuffer === 'function') {
        const ab = await file.arrayBuffer();
        const buf = Buffer.from(ab);
        if (buf.length > 100) {
          fileBuffers.push({
            buffer: buf,
            filename: file.name || 'voice_sample.webm',
            mimeType: file.type || 'audio/mpeg',
          });
        }
      }
    }

    // Se veio URL de amostra já salva no Firebase Storage e nenhum arquivo novo foi enviado agora
    const existingVoiceSampleUrl = String(formData.get('existingVoiceSampleUrl') || relative.voiceSampleUrl || '');
    if (fileBuffers.length === 0 && existingVoiceSampleUrl && existingVoiceSampleUrl.startsWith('http')) {
      try {
        const fetched = await fetch(existingVoiceSampleUrl);
        if (fetched.ok) {
          const ab = await fetched.arrayBuffer();
          const buf = Buffer.from(ab);
          if (buf.length > 100) {
            fileBuffers.push({
              buffer: buf,
              filename: 'stored_voice_sample.mp3',
              mimeType: fetched.headers.get('content-type') || 'audio/mpeg',
            });
          }
        }
      } catch {
        // Ignore fetch fallback errors
      }
    }

    const groqKey = settings?.groqKey || process.env.GROQ_API_KEY || '';
    const openaiKey = settings?.openaiKey || process.env.OPENAI_API_KEY || '';

    // Transcrição automática via Groq Whisper para enriquecer o idioleto
    const transcripts = Array.isArray(relative.voiceTranscripts) ? [...relative.voiceTranscripts] : [];
    let addedNewTranscript = false;

    for (const item of fileBuffers.slice(0, 3)) {
      try {
        const rawTranscript = await transcribeAudioBufferWithGroq({
          buffer: item.buffer,
          filename: item.filename,
          mimeType: item.mimeType,
          groqKey,
          openaiKey,
        });
        const cleanTranscript = stripCalibrationBoilerplate(rawTranscript);
        if (cleanTranscript && cleanTranscript.length > 5 && !transcripts.includes(cleanTranscript)) {
          transcripts.push(cleanTranscript);
          addedNewTranscript = true;
        }
      } catch {
        // Non-blocking transcription
      }
    }

    const updatedRelative: Partial<DigitalClone> = {
      ...relative,
      voiceTranscripts: transcripts,
    };

    if (addedNewTranscript) {
      try {
        const updatedMatrix = await extractPersonaProfileWithAI({
          rawInputs: {
            name: updatedRelative.name,
            relationship: updatedRelative.relationship,
            selfNickname: updatedRelative.selfNickname,
            userNickname: updatedRelative.userNickname,
            tone: updatedRelative.tone,
            speakingStyle: updatedRelative.speakingStyle,
            catchphrases: updatedRelative.catchphrases,
            personalityAndOpinions: updatedRelative.personalityAndOpinions,
            memoriesText: updatedRelative.memoriesText,
            samplePhrases: updatedRelative.samplePhrases,
            lifeValues: updatedRelative.lifeValues,
            voiceTranscripts: transcripts,
          },
          existingRelative: updatedRelative,
          groqKey,
          openaiKey,
        });
        if (updatedMatrix) {
          updatedRelative.personaMatrix = updatedMatrix;
          if (!updatedRelative.selfNickname && updatedMatrix.selfNickname) {
            updatedRelative.selfNickname = updatedMatrix.selfNickname;
          }
          if ((!updatedRelative.tone || updatedRelative.tone === 'Natural, humano e espontâneo') && updatedMatrix.tone) {
            updatedRelative.tone = updatedMatrix.tone;
          }
          if (!updatedRelative.speakingStyle && updatedMatrix.speakingStyle) {
            updatedRelative.speakingStyle = updatedMatrix.speakingStyle;
          }
          if (!updatedRelative.catchphrases && updatedMatrix.catchphrases) {
            updatedRelative.catchphrases = updatedMatrix.catchphrases;
          }
        }
      } catch {
        // Non-blocking
      }
    }

    const activeElevenKey = resolveElevenLabsApiKey(
      elevenlabsKeyOverride || settings?.elevenlabsKey || process.env.ELEVENLABS_API_KEY || ''
    );

    const cloneResult = await cloneVoiceFromBuffers({
      apiKey: activeElevenKey,
      name: updatedRelative.name || 'Avatar Digital',
      description: `${updatedRelative.relationship || 'Familiar'} - ${updatedRelative.tone || 'Clone Vocal'}`,
      files: fileBuffers,
    });

    if (cloneResult.success && cloneResult.voiceId) {
      updatedRelative.voiceId = cloneResult.voiceId;
      updatedRelative.voiceMode = 'elevenlabs_cloned';
      updatedRelative.voiceError = null;
      updatedRelative.compiledSeed = compileRelativeSeed(updatedRelative);

      return NextResponse.json({
        success: true,
        cloneResult,
        relative: updatedRelative,
      });
    }

    updatedRelative.voiceMode = 'clone_failed';
    updatedRelative.voiceError = cloneResult.message;
    updatedRelative.compiledSeed = compileRelativeSeed(updatedRelative);

    return NextResponse.json(
      {
        success: false,
        error: cloneResult.message,
        cloneResult,
        relative: updatedRelative,
      },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Erro no processamento de voz.' }, { status: 500 });
  }
}
