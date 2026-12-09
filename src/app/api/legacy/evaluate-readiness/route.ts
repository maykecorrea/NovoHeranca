import { NextRequest, NextResponse } from 'next/server';
import {
  evaluatePersonaReadiness,
  extractPersonaProfileWithAI,
} from '@/lib/legacy/ai-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      relationship,
      selectedTraits,
      interviewAnswers,
      selfNickname,
      userNickname,
      tone,
      speakingStyle,
      catchphrases,
      personalityAndOpinions,
      memoriesText,
      samplePhrases,
      lifeValues,
      existingRelative,
      settings,
    } = body || {};

    const groqKey = settings?.groqKey || process.env.GROQ_API_KEY || '';
    const openaiKey = settings?.openaiKey || process.env.OPENAI_API_KEY || '';

    let extractedProfile = null;
    const hasSpokenAnswers =
      Array.isArray(interviewAnswers) &&
      interviewAnswers.some((a: any) => a && String(a).trim().length > 3);

    if (hasSpokenAnswers) {
      extractedProfile = await extractPersonaProfileWithAI({
        rawInputs: {
          name: name || existingRelative?.name || '',
          relationship: relationship || existingRelative?.relationship || '',
          selectedTraits,
          interviewAnswers,
          selfNickname,
          userNickname,
          tone,
          speakingStyle,
          catchphrases,
          personalityAndOpinions,
          memoriesText,
          samplePhrases,
          lifeValues,
        },
        existingRelative: existingRelative || {},
        groqKey,
        openaiKey,
      });
    }

    const mergedInputs = {
      name: name || existingRelative?.name || 'Familiar',
      relationship: relationship || existingRelative?.relationship || 'Familiar',
      selfNickname: (selfNickname && selfNickname.trim()) || extractedProfile?.selfNickname || '',
      userNickname: (userNickname && userNickname.trim()) || extractedProfile?.userNickname || '',
      tone:
        (tone && tone.trim()) ||
        (Array.isArray(selectedTraits) && selectedTraits.length ? selectedTraits.join(', ') : '') ||
        extractedProfile?.tone ||
        '',
      speakingStyle: (speakingStyle && speakingStyle.trim()) || extractedProfile?.speakingStyle || '',
      catchphrases: (catchphrases && catchphrases.trim()) || extractedProfile?.catchphrases || '',
      personalityAndOpinions:
        (personalityAndOpinions && personalityAndOpinions.trim()) ||
        [
          extractedProfile?.likesAndPassions ? `O que amava: ${extractedProfile.likesAndPassions}` : '',
          extractedProfile?.dislikesAndCritiques ? `O que odiava/criticava: ${extractedProfile.dislikesAndCritiques}` : '',
        ]
          .filter(Boolean)
          .join(' | ') ||
        '',
      memoriesText: (memoriesText && memoriesText.trim()) || extractedProfile?.memoriesAndFacts || '',
      samplePhrases:
        (samplePhrases && samplePhrases.trim()) ||
        (Array.isArray(extractedProfile?.samplePhrases) ? extractedProfile.samplePhrases.join(' | ') : '') ||
        '',
      lifeValues: (lifeValues && lifeValues.trim()) || extractedProfile?.worldviewAndValues || '',
    };

    const evaluation = await evaluatePersonaReadiness({
      inputs: mergedInputs,
      groqKey,
      openaiKey,
    });

    return NextResponse.json({
      success: true,
      mergedInputs,
      extractedProfile,
      evaluation,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Erro na auditoria de perfil.' }, { status: 500 });
  }
}
