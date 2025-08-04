# 计算器前端

基于 Next.js 构建的现代化计算器界面，通过 ConnectRPC 与 Go 后端通信。

## 功能特性

- 🎨 现代化 UI 设计
- 📱 响应式布局
- ⚡ 实时计算
- 🔄 错误处理
- 🎯 直观的操作符选择
- 🌈 美观的渐变背景

## 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
# 安装依赖
npm install
# 或
yarn install
```

### 生成代码

```bash
npx buf generate ../server/calculator.proto
```

### 运行开发服务器

```bash
# 启动开发服务器
npm run dev
# 或
yarn dev
```

应用将在 `http://localhost:3000` 启动。

### 构建生产版本

```bash
# 构建生产版本
npm run build
# 或
yarn build

# 启动生产服务器
npm run start
# 或
yarn start
```

## 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **图标**: Lucide React
- **通信**: ConnectRPC

## 📁 项目目录结构

```
web/
├── app/                          # Next.js App Router
│   ├── globals.css              # 全局样式
│   ├── layout.tsx               # 根布局
│   ├── page.tsx                 # 主页面
│   └── api/                     # API 路由
├── gen/                         # 生成的 TypeScript 代码
│   ├── calculator_pb.ts         # protobuf 类型定义
│   └── calculator_connect.ts    # ConnectRPC 客户端
├── buf.yaml                     # buf 配置文件
├── buf.gen.yaml                 # buf 代码生成配置
├── package.json                 # 项目依赖配置
├── package-lock.json            # 依赖锁定文件
├── tsconfig.json                # TypeScript 配置
├── next.config.js               # Next.js 配置
├── next-env.d.ts               # Next.js 类型声明
├── tailwind.config.js           # Tailwind CSS 配置
├── postcss.config.js            # PostCSS 配置
├── README.md                    # 项目说明文档
└── node_modules/                # 依赖包目录
```

## 开发

确保后端服务器在 `http://localhost:8080` 运行，前端会自动通过 API 代理连接到后端。 