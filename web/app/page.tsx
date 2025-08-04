'use client';

import { useState } from 'react';
import { Calculator, Plus, Minus, X, Divide } from 'lucide-react';

const operations = [
  { symbol: '+', name: 'add', backendOp: '+', icon: Plus },
  { symbol: '-', name: 'subtract', backendOp: '-', icon: Minus },
  { symbol: '×', name: 'multiply', backendOp: '*', icon: X },
  { symbol: '÷', name: 'divide', backendOp: '/', icon: Divide },
];

export default function Home() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCalculate = async () => {
    console.log('前端开始计算:', { a, b, operation }); // 这行会显示在浏览器控制台
    
    if (!a || !b || !operation) {
      setError('请填写所有字段');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const selectedOp = operations.find(op => op.name === operation);
      if (!selectedOp) {
        throw new Error('无效的操作符');
      }

      console.log('发送请求:', { a, b, operation: selectedOp.backendOp }); // 客户端日志

      const response = await fetch('/api/calculator', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          a: parseFloat(a),
          b: parseFloat(b),
          operation: selectedOp.backendOp,
        }),
      });

      const data = await response.json();
      console.log('收到响应:', data); // 客户端日志

      // 检查 ConnectRPC 错误响应
      if (data.error) {
        throw new Error(data.error);
      }

      if (!response.ok) {
        throw new Error(data.error || '计算失败');
      }

      setResult(data.result);
    } catch (error: any) {
      console.error('计算错误:', error); // 客户端日志
      setError(error.message || '计算失败，请重试');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setA('');
    setB('');
    setOperation('');
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Calculator className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800">计算器</h1>
          <p className="text-gray-600 mt-2">Go + ConnectRPC + Next.js</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                第一个数字
              </label>
              <input
                type="number"
                value={a}
                onChange={(e) => setA(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="输入第一个数字"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                第二个数字
              </label>
              <input
                type="number"
                value={b}
                onChange={(e) => setB(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="输入第二个数字"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              选择操作
            </label>
            <div className="grid grid-cols-4 gap-2">
              {operations.map((op) => {
                const Icon = op.icon;
                return (
                  <button
                    key={op.name}
                    onClick={() => setOperation(op.name)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      operation === op.name
                        ? 'border-blue-500 bg-blue-50 text-blue-600'
                        : 'border-gray-200 hover:border-gray-300 text-gray-600'
                    }`}
                  >
                    <Icon className="w-6 h-6 mx-auto" />
                    <span className="block text-xs mt-1">{op.symbol}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {result !== null && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 font-medium">
                计算结果: <span className="text-2xl font-bold">{result}</span>
              </p>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleCalculate}
              disabled={loading || !a || !b || !operation}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? '计算中...' : '计算'}
            </button>
            <button
              onClick={handleClear}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              清除
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 