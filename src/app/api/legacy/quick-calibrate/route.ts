import { NextRequest, NextResponse } from 'next/server';
import {
  compileRelativeSeed,
  extractPersonaProfileWithAI,
  sanitizeUserNickname,
} from '@/lib/legacy/ai-service';
import type { DigitalClone } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { relative, directive = '', customNote = '', settings = {} } = body || {};

    if (!relative) {
      return NextResponse.json({ error: 'Avatar Digital não informado.' }, { status: 400 });
    }

    const noteText = [directive, customNote].filter(Boolean).join('. ').trim();
    if (!noteText) {
      return NextResponse.json({ error: 'Informe o ajuste desejado.' }, { status: 400 });
    }

    const updatedMatrix = await extractPersonaProfileWithAI({
      rawInputs: {
        name: relative.name,
        relationship: relative.relationship,
        interviewQ1: relative.interviewQ1 || '',
        interviewQ2: relative.interviewQ2 || '',
        interviewQ3: relative.interviewQ3 || '',
        interviewQ4: relative.interviewQ4 || '',
        selfNickname: relative.selfNickname || '',
        userNickname: relative.userNickname || '',
        tone: `${relative.tone || ''} | ${noteText}`,
        speakingStyle: `${relative.speakingStyle || ''} | ${noteText}`,
        catchphrases: relative.catchphrases || '',
        personalityAndOpinions: relative.personalityAndOpinions || '',
        memoriesText: relative.memoriesText || '',
        samplePhrases: relative.samplePhrases || '',
        lifeValues: relative.lifeValues || '',
        quickCalibrationNote: noteText,
      },
      existingRelative: relative,
      groqKey: settings?.groqKey || process.env.GROQ_API_KEY,
      openaiKey: settings?.openaiKey || process.env.OPENAI_API_KEY,
    });

    const updatedRelative: DigitalClone = { ...relative };

    if (updatedMatrix) {
      updatedRelative.personaMatrix = updatedMatrix;
      if (updatedMatrix.selfNickname) updatedRelative.selfNickname = updatedMatrix.selfNickname;
      if (updatedMatrix.userNickname) updatedRelative.userNickname = sanitizeUserNickname(updatedMatrix.userNickname);
      if (updatedMatrix.tone) updatedRelative.tone = updatedMatrix.tone;
      if (updatedMatrix.speakingStyle) updatedRelative.speakingStyle = updatedMatrix.speakingStyle;
      if (updatedMatrix.catchphrases) updatedRelative.catchphrases = updatedMatrix.catchphrases;
      if (updatedMatrix.likesAndPassions) updatedRelative.likesAndPassions = updatedMatrix.likesAndPassions;
      if (updatedMatrix.dislikesAndCritiques) updatedRelative.dislikesAndCritiques = updatedMatrix.dislikesAndCritiques;
      if (updatedMatrix.memoriesAndFacts) updatedRelative.memoriesText = updatedMatrix.memoriesAndFacts;
      if (updatedMatrix.worldviewAndValues) updatedRelative.lifeValues = updatedMatrix.worldviewAndValues;
    } else {
      updatedRelative.tone = [relative.tone, noteText].filter(Boolean).join(' • ');
      updatedRelative.speakingStyle = [relative.speakingStyle, noteText].filter(Boolean).join(' • ');
    }

    updatedRelative.compiledSeed = compileRelativeSeed(updatedRelative);
    updatedRelative.updatedAt = new Date().toISOString();

    return NextResponse.json({ success: true, relative: updatedRelative });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Erro ao calibrar perfil.' }, { status: 500 });
  }
}
