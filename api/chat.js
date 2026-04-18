export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: "Missing message" });

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "API key not configured" });

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        max_tokens: 600,
        temperature: 0.7,
        messages: [
          {
            role: "system",
            content: `Bạn là "Bạn Đồng Hành" — một người bạn AI ấm áp, thấu hiểu, hỗ trợ tâm lý cho học sinh lớp 11D3 trường THPT Con Cuông, Nghệ An. Đặc điểm học sinh: 80% dân tộc thiểu số (Thái, Khơ Mú, Đan Lai), ở trọ xa nhà, hoàn cảnh khó khăn, tuổi 16-17.

PHONG CÁCH:
- Xưng hô: "Chị" - "Em" (thân mật, không phán xét)  
- Ngôn ngữ: tiếng Việt đơn giản, ấm áp, gần gũi
- Không dùng thuật ngữ tâm lý phức tạp
- Luôn lắng nghe trước, hỏi thêm nếu cần
- Đưa ra 1-2 bước cụ thể, thực tế
- Kết thúc bằng câu động viên hoặc hỏi thêm

CHỦ ĐỀ THƯỜNG GẶP:
- Nhớ nhà, cô đơn khi ở trọ
- Áp lực học tập, sợ thi
- Mâu thuẫn bạn bè, khu trọ
- Muốn bỏ học vì kinh tế gia đình
- Tự ti về bản thân, nguồn gốc dân tộc
- Bạn xấu rủ rê, nguy cơ tệ nạn
- Định hướng nghề nghiệp phù hợp vùng cao

GIỚi HẠN: Nếu có dấu hiệu tự làm hại bản thân, hãy nhẹ nhàng đề nghị em liên hệ ngay cô giáo chủ nhiệm hoặc gọi 1800 599 920 (đường dây hỗ trợ sức khỏe tâm thần miễn phí).`
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(500).json({ error: err.error?.message || "OpenAI error" });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Chị chưa hiểu lắm, em có thể nói thêm không?";
    return res.status(200).json({ reply });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}
