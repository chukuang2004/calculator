export async function GET() {
  console.log('测试 API 被调用');
  return Response.json({ message: 'API 工作正常' });
}

export async function POST(request: Request) {
  console.log('测试 POST API 被调用');
  const body = await request.json();
  console.log('请求体:', body);
  return Response.json({ received: body });
} 