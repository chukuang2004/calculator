package main

import (
	"context"
	"testing"

	genv1 "calculator/gen/calculator/v1"

	"github.com/bufbuild/connect-go"
)

func TestCalculatorServer_Calculate(t *testing.T) {
	server := &CalculatorServer{}

	tests := []struct {
		name      string
		a         float64
		b         float64
		operation string
		want      float64
		wantErr   bool
		errMsg    string
	}{
		{
			name:      "加法测试",
			a:         10,
			b:         5,
			operation: "+",
			want:      15,
			wantErr:   false,
		},
		{
			name:      "减法测试",
			a:         10,
			b:         5,
			operation: "-",
			want:      5,
			wantErr:   false,
		},
		{
			name:      "乘法测试",
			a:         10,
			b:         5,
			operation: "*",
			want:      50,
			wantErr:   false,
		},
		{
			name:      "除法测试",
			a:         10,
			b:         5,
			operation: "/",
			want:      2,
			wantErr:   false,
		},
		{
			name:      "除零测试",
			a:         10,
			b:         0,
			operation: "/",
			want:      0,
			wantErr:   true,
			errMsg:    "除数不能为零",
		},
		{
			name:      "无效操作符测试",
			a:         10,
			b:         5,
			operation: "%",
			want:      0,
			wantErr:   true,
			errMsg:    "不支持的操作符: %",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := connect.NewRequest(&genv1.CalculateRequest{
				A:         tt.a,
				B:         tt.b,
				Operation: tt.operation,
			})

			resp, err := server.Calculate(context.Background(), req)

			if tt.wantErr {
				if err != nil {
					t.Errorf("Calculate() error = %v, wantErr %v", err, tt.wantErr)
					return
				}
				if resp.Msg.Error != tt.errMsg {
					t.Errorf("Calculate() error message = %v, want %v", resp.Msg.Error, tt.errMsg)
				}
			} else {
				if err != nil {
					t.Errorf("Calculate() unexpected error = %v", err)
					return
				}
				if resp.Msg.Result != tt.want {
					t.Errorf("Calculate() result = %v, want %v", resp.Msg.Result, tt.want)
				}
			}
		})
	}
}

func TestCalculatorServer_Calculate_EdgeCases(t *testing.T) {
	server := &CalculatorServer{}

	tests := []struct {
		name      string
		a         float64
		b         float64
		operation string
		want      float64
	}{
		{
			name:      "负数加法",
			a:         -10,
			b:         5,
			operation: "+",
			want:      -5,
		},
		{
			name:      "零值测试",
			a:         0,
			b:         5,
			operation: "+",
			want:      5,
		},
		{
			name:      "小数测试",
			a:         3.5,
			b:         2.5,
			operation: "+",
			want:      6.0,
		},
		{
			name:      "大数测试",
			a:         999999,
			b:         1,
			operation: "+",
			want:      1000000,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := connect.NewRequest(&genv1.CalculateRequest{
				A:         tt.a,
				B:         tt.b,
				Operation: tt.operation,
			})

			resp, err := server.Calculate(context.Background(), req)

			if err != nil {
				t.Errorf("Calculate() unexpected error = %v", err)
				return
			}

			if resp.Msg.Result != tt.want {
				t.Errorf("Calculate() result = %v, want %v", resp.Msg.Result, tt.want)
			}
		})
	}
}

func TestCalculatorServer_Calculate_ErrorHandling(t *testing.T) {
	server := &CalculatorServer{}

	// 测试空操作符
	req := connect.NewRequest(&genv1.CalculateRequest{
		A:         10,
		B:         5,
		Operation: "",
	})

	resp, err := server.Calculate(context.Background(), req)
	if err != nil {
		t.Errorf("Calculate() unexpected error = %v", err)
		return
	}

	if resp.Msg.Error == "" {
		t.Error("Calculate() should return error for empty operation")
	}
}

// 基准测试
func BenchmarkCalculatorServer_Calculate(b *testing.B) {
	server := &CalculatorServer{}
	req := connect.NewRequest(&genv1.CalculateRequest{
		A:         10,
		B:         5,
		Operation: "+",
	})

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, err := server.Calculate(context.Background(), req)
		if err != nil {
			b.Errorf("Calculate() error = %v", err)
		}
	}
}
