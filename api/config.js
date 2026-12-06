module.exports = function config(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).end()
  }

  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY

  if (
    !url ||
    !URL.canParse(url) ||
    new URL(url).protocol !== 'https:' ||
    !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key || '')
  ) {
    return res.status(503).json({
      error: '온라인 서버 설정을 확인해 주세요.'
    })
  }

  return res.status(200).json({ url, key })
}
