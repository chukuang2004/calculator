# 计算器后端服务

基于 Go + ConnectRPC 的计算器后端服务。

## 快速开始

```bash
# 安装依赖
go mod tidy

# 生成 protobuf 代码
make generate

# 启动服务器
make run
```

## 项目结构

```
server/              # Go + ConnectRPC 后端
├── main.go         # 主程序
├── calculator.proto # Protobuf 定义
├── go.mod          # Go 模块
├── Makefile        # 构建脚本
└── README.md       # 后端说明
```

## 🛠️ 技术栈

### 后端
- **语言**: Go 1.23.0+
- **框架**: ConnectRPC
- **协议**: Protocol Buffers
- **特性**: HTTP/2, CORS 支持

## ✨ 功能特性

- ✅ 基础四则运算（加、减、乘、除）
- ✅ 实时计算结果显示
- ✅ 错误处理（除零等）
- ✅ 现代化 UI 设计
- ✅ 响应式布局
- ✅ 直观的操作符选择
- ✅ 加载状态指示
- ✅ 前后端通信正常

## 🔧 开发

### 后端开发

```bash
cd server

# 生成 protobuf 代码
make generate

# 构建项目
make build

# 运行测试
go test ./...
```


## 🌐 API 端点

- **ConnectRPC 端点**: `http://localhost:8080/calculator.v1.CalculatorService/`

## 🐛 故障排除

### 代理问题
如果遇到 Privoxy 错误，请禁用代理：
```bash
unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY
```

### 端口冲突
确保端口 8080 没有被其他程序占用。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## �� 许可证

MIT License 