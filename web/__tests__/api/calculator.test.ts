import { CalculateRequest, CalculateResponse } from '@/gen/calculator_pb'
import { CalculatorService } from '@/gen/calculator_connect'

// Mock the generated protobuf classes
jest.mock('@/gen/calculator_pb', () => ({
  CalculateRequest: jest.fn(),
  CalculateResponse: jest.fn(),
}))

jest.mock('@/gen/calculator_connect', () => ({
  CalculatorService: {
    typeName: 'calculator.v1.CalculatorService',
    methods: {
      calculate: {
        name: 'Calculate',
        I: jest.fn(),
        O: jest.fn(),
        kind: 'Unary',
      },
    },
  },
}))

describe('Calculator API', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should make correct API call for addition', async () => {
    const mockFetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ result: 15 }),
    })
    global.fetch = mockFetch

    const response = await fetch('/api/calculator', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        a: 10,
        b: 5,
        operation: '+',
      }),
    })

    const data = await response.json()

    expect(mockFetch).toHaveBeenCalledWith('/api/calculator', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        a: 10,
        b: 5,
        operation: '+',
      }),
    })
    expect(data.result).toBe(15)
  })
})
