# 逸锴的留言板

一个基于 Vue3 + Egg.js + MySQL 的留言板应用，支持移动端访问、头像上传、地理定位、点赞和分页功能。

## 技术栈

### 前端 (frontend/frontend)
- Vue 3 + TypeScript
- Vant UI 组件库
- Pinia 状态管理
- Vite 构建工具
- 高德地图 API（地理定位）

### 后端 (admin)
- Egg.js 框架
- Sequelize ORM
- MySQL 数据库
- TypeScript

## 项目结构

```
MessageBoard/
├── admin/                 # 后端项目
│   ├── app/
│   │   ├── controller/   # 控制器
│   │   ├── service/      # 服务层
│   │   ├── model/        # 数据模型
│   │   ├── middleware/   # 中间件
│   │   └── public/       # 静态文件（头像上传）
│   ├── config/           # 配置文件
│   └── package.json
│
└── frontend/frontend/    # 前端项目
    ├── src/
    │   ├── api/          # API 接口
    │   ├── components/   # 组件
    │   ├── view/         # 页面
    │   ├── router/       # 路由
    │   ├── utils/        # 工具函数
    │   └── styles/       # 样式
    └── package.json
```

## 环境要求

- Node.js >= 16.x
- MySQL >= 5.7
- npm 或 yarn

## 安装和启动

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd MessageBoard
```

### 2. 数据库配置

#### 创建数据库

```sql
CREATE DATABASE ykmaster_message_board CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 修改数据库配置

编辑 `admin/config/config.default.ts`，修改数据库连接信息：

```typescript
config.sequelize = {
  dialect: 'mysql',
  host: 'localhost',
  port: 3306,
  database: 'ykmaster_message_board',
  username: 'root',          // 修改为你的数据库用户名
  password: '123456',        // 修改为你的数据库密码
  // ...其他配置
}
```

### 3. 启动后端

```bash
cd admin
npm install          # 安装依赖
npm run dev          # 启动开发服务器（端口 9980）
```

后端会自动创建数据库表（通过 Sequelize 自动同步）。

### 4. 启动前端

打开新的终端窗口：

```bash
cd frontend/frontend
npm install          # 安装依赖
npm run dev          # 启动开发服务器（端口 5173）
```

### 5. 访问应用

- 前端地址: http://localhost:5173
- 后端 API: http://localhost:9980


## 配置说明

### 高德地图 API Key（可选）

如需自定义地理定位功能，请修改 `frontend/frontend/src/utils/location.ts`：

```typescript
const AMAP_KEY = '你的高德地图API Key'
```

申请地址: https://lbs.amap.com/

### 端口配置

#### 后端端口

修改 `admin/config/config.default.ts`:

```typescript
config.cluster = {
  listen: {
    port: 9980, 
  }
}
```

#### 前端端口和代理

修改 `frontend/frontend/vite.config.ts`:

```typescript
server: {
  port: 5173,  // 前端端口
  host: true,
  proxy: {
    '/api': {
      target: 'http://localhost:9980',  // 后端地址
      changeOrigin: true,
    },
  },
}
```

## 生产部署

### 前端构建

```bash
cd frontend/frontend
npm run build
```

构建产物在 `dist/` 目录，可部署到任何静态服务器。

### 后端部署

```bash
cd admin
npm run start   # 守护进程模式启动
npm run stop    # 停止服务
```


## 开发者

逸锴

## 许可证

MIT
