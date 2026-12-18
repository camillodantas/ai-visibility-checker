export default function handler(req, res){
  res.setHeader('content-type','application/json; charset=utf-8');
  res.statusCode = req.method==='GET' ? 200 : 405;
  return res.end(JSON.stringify({ok:req.method==='GET',service:'ai-visibility-checker',version:'1.0.0'}));
}
