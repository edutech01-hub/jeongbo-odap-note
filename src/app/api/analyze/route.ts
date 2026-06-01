import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SUBJECT_CONTEXT: Record<string, string> = {
  국어: '중학교 국어 (문학, 문법, 읽기, 쓰기, 말하기/듣기)',
  영어: '중학교 영어 (문법, 어휘, 독해, 영작)',
  수학: '중학교 수학 (수와 연산, 문자와 식, 함수, 기하, 통계)',
  과학: '중학교 과학 (물리, 화학, 생명과학, 지구과학)',
  역사: '중학교 역사 (한국사 및 세계사)',
};

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, subject, problemCount } = await req.json();

    if (!imageBase64 || !subject || !problemCount) {
      return NextResponse.json({ error: '필수 데이터가 누락되었습니다.' }, { status: 400 });
    }

    const subjectContext = SUBJECT_CONTEXT[subject] || subject;

    const systemPrompt = `당신은 ${subjectContext} 전문 교사입니다.
학생이 업로드한 문제 사진을 분석하여 다음을 수행합니다:
1. 문제의 주제와 핵심 개념을 파악합니다.
2. 관련 단원의 중점 개념을 요약합니다.
3. 유사한 새 문제를 지정된 개수만큼 생성합니다.
4. 핵심 개념에 대한 빈칸 뚫기 문제를 10개 생성합니다.

반드시 JSON 형식으로만 응답하세요.`;

    const userPrompt = `이 ${subject} 문제 사진을 분석해주세요.

다음 JSON 형식으로 정확히 응답해주세요:
{
  "topic": "문제의 주제 (예: 이차방정식, 광합성, 고려시대 등)",
  "analysis": "문제 유형과 내용에 대한 상세 분석 (2-3문장)",
  "keyConcepts": [
    { "concept": "핵심개념1", "explanation": "설명" },
    { "concept": "핵심개념2", "explanation": "설명" },
    { "concept": "핵심개념3", "explanation": "설명" }
  ],
  "unitSummary": "관련 단원의 핵심 내용 요약 (3-5문장으로 상세히)",
  "similarProblems": [
    {
      "number": 1,
      "question": "유사 문제 내용 (업로드한 문제와 비슷한 유형)",
      "choices": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "정답 (예: ③)",
      "explanation": "풀이 설명"
    }
  ],
  "fillInBlanks": [
    {
      "number": 1,
      "sentence": "빈칸이 포함된 문장 (빈칸은 ___로 표시)",
      "answer": "정답",
      "hint": "힌트"
    }
  ]
}

similarProblems는 정확히 ${problemCount}개, fillInBlanks는 정확히 10개를 생성하세요.
객관식이 어울리지 않는 과목(역사 서술형, 수학 풀이형 등)은 choices 없이 주관식으로 만들어도 됩니다.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: imageBase64,
                detail: 'high',
              },
            },
            { type: 'text', text: userPrompt },
          ],
        },
      ],
      max_tokens: 4000,
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: 'AI 응답을 받지 못했습니다.' }, { status: 500 });
    }

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: '분석 중 오류가 발생했습니다. 다시 시도해주세요.' },
      { status: 500 }
    );
  }
}
