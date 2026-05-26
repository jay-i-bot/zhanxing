import { callDeepSeek } from '@/lib/ai/provider';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { birthdate, lang } = await req.json();

  if (!birthdate) {
    return Response.json({ error: 'birthdate required' }, { status: 400 });
  }

  const today = new Date().toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  const isChinese = lang === 'zh';

  const prompt = isChinese
    ? `出生日期: ${birthdate}，今天: ${today}

为出生于 ${birthdate} 的人做今日运势分析。只回复JSON，不含其他文字：
{
  "overallStars": <1-5整数>,
  "overall": "<今日总运概述，2-3句，有温度感，不要套话>",
  "love": "<感情运详细分析，2句，单身和恋爱中的人都适用>",
  "career": "<事业运详细分析，2句，包括今日适合做什么>",
  "wealth": "<财运分析，1-2句，是否适合投资或消费>",
  "health": "<健康运，1-2句，提醒注意身体哪个部位或状态>",
  "luckyColor": "<今日幸运色，只写颜色名称，如"靛蓝色">",
  "luckyNumber": "<今日幸运数字，1-2个数字>",
  "advice": "<今日最重要的一句建议，简短有力，像长辈的叮咛>"
}`
    : `วันเกิด: ${birthdate}，วันนี้: ${today}

วิเคราะห์ดวงชะตาวันนี้สำหรับคนเกิดวันที่ ${birthdate} ตอบเป็น JSON เท่านั้น:
{
  "overallStars": <1-5>,
  "overall": "<สรุปดวงรวม 2-3 ประโยค มีความอบอุ่น ไม่ใช่สูตรสำเร็จ>",
  "love": "<ดวงความรัก 2 ประโยค ใช้ได้ทั้งคนโสดและมีคู่>",
  "career": "<ดวงการงาน 2 ประโยค รวมถึงสิ่งที่ควรทำวันนี้>",
  "wealth": "<ดวงการเงิน 1-2 ประโยค เหมาะลงทุนหรือใช้จ่ายไหม>",
  "health": "<ดวงสุขภาพ 1-2 ประโยค แนะนำให้ดูแลส่วนใดเป็นพิเศษ>",
  "luckyColor": "<สีมงคลวันนี้ เช่น สีน้ำเงินเข้ม>",
  "luckyNumber": "<เลขมงคล 1-2 ตัว>",
  "advice": "<คำแนะนำสำคัญที่สุดของวันนี้ กระชับ ดุจผู้ใหญ่บอก>"
}`;

  try {
    const response = await callDeepSeek({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: isChinese
            ? '你是一位温暖准确的命理师，融合中国传统命理与现代心理洞察，只回复JSON，不含其他文字。'
            : 'คุณคือนักโหราศาสตร์ไทยที่อบอุ่นและแม่นยำ ผสมดูดวงแบบไทยกับจิตวิทยาสมัยใหม่ ตอบเป็น JSON เท่านั้น',
        },
        { role: 'user', content: prompt },
      ],
      maxTokens: 700,
      temperature: 0.75,
      stream: false,
    });

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content ?? '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in response');

    return Response.json(JSON.parse(jsonMatch[0]));
  } catch {
    return Response.json(
      isChinese
        ? {
            overallStars: 3,
            overall: '今天是平静蓄力的一天，不必强求，顺其自然即是最好的状态。',
            love: '感情上宜多倾听，少表达，对方需要你的理解多过言语。',
            career: '工作中遇到阻碍时先搁置，下午思路会更清晰。',
            wealth: '今日不宜大额消费，小额支出无妨，量入为出最稳妥。',
            health: '注意颈肩部位，久坐后记得起身活动，保持水分补充。',
            luckyColor: '墨绿色',
            luckyNumber: '3、8',
            advice: '慢下来，你已经做得足够好了。',
          }
        : {
            overallStars: 3,
            overall: 'วันนี้เป็นวันแห่งการสะสมพลัง ไม่ต้องเร่งรีบ ปล่อยให้ทุกอย่างดำเนินไปตามธรรมชาติ',
            love: 'ด้านความรัก ควรรับฟังมากกว่าพูด คู่ของคุณต้องการความเข้าใจมากกว่าคำพูด',
            career: 'หากเจออุปสรรคในงาน ลองพักก่อน ตอนบ่ายความคิดจะใสขึ้น',
            wealth: 'ไม่เหมาะลงทุนใหญ่วันนี้ จ่ายเล็กน้อยได้ แต่ระวังรายจ่ายที่ไม่จำเป็น',
            health: 'ดูแลบ่าและคอเป็นพิเศษ ลุกขึ้นยืดเส้นบ้างถ้านั่งนาน และดื่มน้ำให้เพียงพอ',
            luckyColor: 'สีเขียวเข้ม',
            luckyNumber: '3, 8',
            advice: 'ช้าลงหน่อย คุณทำได้ดีพอแล้ว',
          },
      { status: 200 }
    );
  }
}
