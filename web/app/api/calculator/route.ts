import { createConnectTransport } from '@connectrpc/connect-web';
import { CalculatorService } from '../../gen/calculator_connect';
import { CalculateRequest } from '../../gen/calculator_pb';

const transport = createConnectTransport({
  baseUrl: 'http://localhost:8080',
});

export async function POST(request: Request) {
  console.log('API 路由被调用');
  
  try {
    const body = await request.json();
    console.log('请求体:', body);
    
    const { a, b, operation } = body;

    const response = await fetch('http://localhost:8080/calculator.v1.CalculatorService/Calculate', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Connect-Protocol-Version': '1'
      },
      body: JSON.stringify({ a: parseFloat(a), b: parseFloat(b), operation }),
    });

    const data = await response.json();
    console.log('后端响应:', data);
    
    return Response.json({ result: data.result });
  } catch (error: any) {
    console.error('API 错误:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
} 