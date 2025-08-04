import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import Home from '@/app/page'

// Mock fetch
const mockFetch = jest.fn()
global.fetch = mockFetch

describe('Calculator Component', () => {
  beforeEach(() => {
    mockFetch.mockClear()
  })

  it('renders calculator interface', () => {
    render(<Home />)
    
    // 检查标题
    expect(screen.getByText('计算器')).toBeInTheDocument()
    expect(screen.getByText('Go + ConnectRPC + Next.js')).toBeInTheDocument()
    
    // 检查输入框
    expect(screen.getByPlaceholderText('输入第一个数字')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('输入第二个数字')).toBeInTheDocument()
    
    // 检查标签
    expect(screen.getByText('第一个数字')).toBeInTheDocument()
    expect(screen.getByText('第二个数字')).toBeInTheDocument()
    expect(screen.getByText('选择操作')).toBeInTheDocument()
    
    // 检查操作按钮
    expect(screen.getByText('计算')).toBeInTheDocument()
    expect(screen.getByText('清除')).toBeInTheDocument()
  })

  it('performs addition calculation', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ result: 15 }),
    })

    render(<Home />)
    
    // 输入数字
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '10' },
    })
    fireEvent.change(screen.getByPlaceholderText('输入第二个数字'), {
      target: { value: '5' },
    })
    
    // 选择加法操作
    const addButton = screen.getByText('+').closest('button')
    fireEvent.click(addButton!)
    
    // 点击计算按钮
    fireEvent.click(screen.getByText('计算'))
    
    await waitFor(() => {
      // 检查结果显示：分别检查文本和数字
      expect(screen.getByText('计算结果:')).toBeInTheDocument()
      expect(screen.getByText('15')).toBeInTheDocument()
    })
  })

  it('performs subtraction calculation', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ result: 2 }),
    })

    render(<Home />)
    
    // 输入数字
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '4' },
    })
    fireEvent.change(screen.getByPlaceholderText('输入第二个数字'), {
      target: { value: '2' },
    })
    
    // 选择减法操作
    const subtractButton = screen.getByText('-').closest('button')
    fireEvent.click(subtractButton!)
    
    // 点击计算按钮
    fireEvent.click(screen.getByText('计算'))
    
    await waitFor(() => {
      // 检查结果显示：分别检查文本和数字
      expect(screen.getByText('计算结果:')).toBeInTheDocument()
      expect(screen.getByText('2')).toBeInTheDocument()
    })
  })

  it('handles division by zero error', async () => {
    // ConnectRPC 返回 200 状态码但包含 error 字段
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ error: '除数不能为零' }),
    })

    render(<Home />)
    
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '10' },
    })
    fireEvent.change(screen.getByPlaceholderText('输入第二个数字'), {
      target: { value: '0' },
    })
    
    // 选择除法操作
    const divideButton = screen.getByText('÷').closest('button')
    fireEvent.click(divideButton!)
    fireEvent.click(screen.getByText('计算'))
    
    await waitFor(() => {
      expect(screen.getByText('除数不能为零')).toBeInTheDocument()
    })
  })

  it('handles invalid operation error', async () => {
    // 测试不支持的操作符错误
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ error: '不支持的操作符: %' }),
    })

    render(<Home />)
    
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '10' },
    })
    fireEvent.change(screen.getByPlaceholderText('输入第二个数字'), {
      target: { value: '5' },
    })
    
    // 选择乘法操作（但后端会收到错误的操作符）
    const multiplyButton = screen.getByText('×').closest('button')
    fireEvent.click(multiplyButton!)
    fireEvent.click(screen.getByText('计算'))
    
    await waitFor(() => {
      expect(screen.getByText('不支持的操作符: %')).toBeInTheDocument()
    })
  })

  it('validates required fields - button disabled when fields empty', () => {
    render(<Home />)
    
    // 检查计算按钮是否被禁用
    const calculateButton = screen.getByText('计算')
    expect(calculateButton).toBeDisabled()
  })

  it('validates required fields - button enabled when all fields filled', () => {
    render(<Home />)
    
    // 输入所有必需字段
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '10' },
    })
    fireEvent.change(screen.getByPlaceholderText('输入第二个数字'), {
      target: { value: '5' },
    })
    
    // 选择操作
    const addButton = screen.getByText('+').closest('button')
    fireEvent.click(addButton!)
    
    // 检查计算按钮是否启用
    const calculateButton = screen.getByText('计算')
    expect(calculateButton).not.toBeDisabled()
  })

  it('validates when only one field is filled - button remains disabled', () => {
    render(<Home />)
    
    // 只输入第一个数字
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '10' },
    })
    
    // 检查计算按钮仍然被禁用
    const calculateButton = screen.getByText('计算')
    expect(calculateButton).toBeDisabled()
  })

  it('validates when operation is not selected - button remains disabled', () => {
    render(<Home />)
    
    // 输入数字但不选择操作
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '10' },
    })
    fireEvent.change(screen.getByPlaceholderText('输入第二个数字'), {
      target: { value: '5' },
    })
    
    // 检查计算按钮仍然被禁用
    const calculateButton = screen.getByText('计算')
    expect(calculateButton).toBeDisabled()
  })

  it('clears all fields when clear button is clicked', () => {
    render(<Home />)
    
    // 输入一些值
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '10' },
    })
    fireEvent.change(screen.getByPlaceholderText('输入第二个数字'), {
      target: { value: '5' },
    })
    
    // 选择操作
    const addButton = screen.getByText('+').closest('button')
    fireEvent.click(addButton!)
    
    // 点击清除按钮
    fireEvent.click(screen.getByText('清除'))
    
    // 检查字段是否被清空
    expect(screen.getByPlaceholderText('输入第一个数字')).toHaveValue(null)
    expect(screen.getByPlaceholderText('输入第二个数字')).toHaveValue(null)
  })

  it('shows loading state during calculation', async () => {
    // 模拟慢速响应
    mockFetch.mockImplementation(() => 
      new Promise(resolve => 
        setTimeout(() => resolve({
          ok: true,
          json: async () => ({ result: 15 }),
        }), 100)
      )
    )

    render(<Home />)
    
    fireEvent.change(screen.getByPlaceholderText('输入第一个数字'), {
      target: { value: '10' },
    })
    fireEvent.change(screen.getByPlaceholderText('输入第二个数字'), {
      target: { value: '5' },
    })
    
    const addButton = screen.getByText('+').closest('button')
    fireEvent.click(addButton!)
    fireEvent.click(screen.getByText('计算'))
    
    // 检查加载状态
    expect(screen.getByText('计算中...')).toBeInTheDocument()
  })
})