type Env = {
  RESEND_API_KEY?: string;
  CONTACT_EMAIL_FROM?: string;
  CONTACT_EMAIL_TO?: string;
};

type Body = {
  inquiry?: string;
  name?: string;
  school?: string;
  grade?: string;
  subjects?: string[];
  email?: string;
  referral?: string[];
  phone?: string;
  postalCode?: string;
  address?: string;
  message?: string;
};

const DEFAULT_TO = 'mail@nagata-juku.net';

// Cloudflare Pages Functions entrypoint
export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}) => {
  const { request, env } = context;
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const {
    inquiry,
    name,
    school,
    grade,
    subjects,
    email,
    referral,
    phone,
    postalCode,
    address,
    message,
  } = body;
  if (
    !inquiry?.trim() ||
    !name?.trim() ||
    !school?.trim() ||
    !grade?.trim() ||
    !email?.trim() ||
    !phone?.trim()
  ) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const apiKey = env.RESEND_API_KEY;
  const from = env.CONTACT_EMAIL_FROM;
  const to = env.CONTACT_EMAIL_TO?.trim() || DEFAULT_TO;

  if (!apiKey || !from) {
    return new Response(JSON.stringify({ ok: false, code: 'EMAIL_NOT_CONFIGURED' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const text = [
    `お問合せ内容: ${inquiry.trim()}`,
    `お名前: ${name.trim()}`,
    `学校名: ${school.trim()}`,
    `学年: ${grade.trim()}`,
    `ご希望の科目: ${Array.isArray(subjects) && subjects.length ? subjects.join('、') : '（未選択）'}`,
    `メール: ${email.trim()}`,
    Array.isArray(referral) && referral.length
      ? `このサイトをどこで知ったか: ${referral.join('、')}`
      : null,
    `電話: ${phone.trim()}`,
    postalCode?.trim() ? `郵便番号: ${postalCode.trim()}` : null,
    address?.trim() ? `住所: ${address.trim()}` : null,
    message?.trim() ? `ご相談:\n${message.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email.trim(),
      subject: `【永田塾 Webフォーム】${inquiry.trim()}（${name.trim()}様）`,
      text,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error('Resend API error:', res.status, errText);
    return new Response(JSON.stringify({ error: 'Failed to send email' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
