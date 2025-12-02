# Mock 数据

本项目在开发环境中使用 `mockjs` 拦截 AJAX 请求，返回模拟数据，以便在没有后端服务的情况下进行前端开发和调试。

## 如何使用

1.  **创建 mock 文件**：在 `src/mock` 目录下创建一个新的 mock 文件，例如 `src/mock/goods.js`。
2.  **定义 mock API**：在新建的 mock 文件中，使用 `Mock.mock()` 方法定义新的 API。
3.  **导入 mock 文件**：在 `src/mock/index.js` 中导入新创建的 mock 文件。

所有在 `src/mock` 目录中定义的 mock API 都会在开发环境中自动启用。
