package main

import (
	"context"
	"fmt"
	"log"
	"net/http"

	"github.com/bufbuild/connect-go"
	"golang.org/x/net/http2"
	"golang.org/x/net/http2/h2c"

	// 使用正确的模块路径
	calculatorv1 "calculator/gen/calculator/v1"
	calculatorv1connect "calculator/gen/calculator/v1/calculatorv1connect"
)

// CalculatorServer 实现 CalculatorServiceServer 接口
type CalculatorServer struct{}

// Calculate 实现计算逻辑
func (s *CalculatorServer) Calculate(
	ctx context.Context,
	req *connect.Request[calculatorv1.CalculateRequest],
) (*connect.Response[calculatorv1.CalculateResponse], error) {
	a := req.Msg.A
	b := req.Msg.B
	operation := req.Msg.Operation

	var result float64
	var errMsg string

	switch operation {
	case "+":
		result = a + b
	case "-":
		result = a - b
	case "*":
		result = a * b
	case "/":
		if b == 0 {
			errMsg = "除数不能为零"
			return connect.NewResponse(&calculatorv1.CalculateResponse{
				Error: errMsg,
			}), nil
		}
		result = a / b
	default:
		errMsg = "不支持的操作符: " + operation
		return connect.NewResponse(&calculatorv1.CalculateResponse{
			Error: errMsg,
		}), nil
	}

	return connect.NewResponse(&calculatorv1.CalculateResponse{
		Result: result,
	}), nil
}

func main() {
	calculator := &CalculatorServer{}
	mux := http.NewServeMux()
	path, handler := calculatorv1connect.NewCalculatorServiceHandler(calculator)
	mux.Handle(path, handler)

	fmt.Println("🚀 计算器服务器启动在 :8080")
	fmt.Println("📡 ConnectRPC 端点: http://localhost:8080/calculator.v1.CalculatorService/")

	// 启用 CORS
	corsHandler := func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Access-Control-Allow-Origin", "*")
			w.Header().Set("Access-Control-Allow-Methods", "POST, GET, OPTIONS, PUT, DELETE")
			w.Header().Set("Access-Control-Allow-Headers", "Accept, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, Connect-Protocol-Version")

			if r.Method == "OPTIONS" {
				w.WriteHeader(http.StatusOK)
				return
			}

			next.ServeHTTP(w, r)
		})
	}

	// 使用 h2c 支持 HTTP/2
	server := &http.Server{
		Addr:    ":8080",
		Handler: h2c.NewHandler(corsHandler(mux), &http2.Server{}),
	}

	log.Fatal(server.ListenAndServe())
}
