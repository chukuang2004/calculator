.PHONY: generate build run clean

# 生成 protobuf 代码
generate:
	@echo "🔧 生成 protobuf 代码..."
	@mkdir -p gen/calculator/v1
	@protoc --go_out=gen/calculator/v1 --go_opt=paths=source_relative \
		--connect-go_out=gen/calculator/v1 --connect-go_opt=paths=source_relative \
		calculator.proto
	@echo "✅ 代码生成完成"

# 构建项目
build: generate
	@echo "🏗️  构建项目..."
	@go build -o calculator_srv main.go
	@echo "✅ 构建完成"

# 运行服务器
run: build
	@echo "🚀 启动服务器..."
	@./calculator_srv

# 清理生成的文件
clean:
	@echo "🧹 清理生成的文件..."
	@rm -rf gen
	@rm -f calculator_srv

# 安装依赖
install:
	@echo "📦 安装依赖..."
	@go mod download
	@go install github.com/bufbuild/connect-go/cmd/protoc-gen-connect-go@latest 