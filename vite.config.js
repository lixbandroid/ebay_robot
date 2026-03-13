/*
 * @Date: 2021-04-23 10:10:35
 * @LastEditors: mark
 * @LastEditTime: 2021-06-23 13:31:48
 * @Description: Do not edit
 */
import { defineConfig } from 'vite'
// import reactRefresh from '@vitejs/plugin-react-refresh'
// import vitePluginImp from 'vite-plugin-imp'
import path from 'path'
import react from '@vitejs/plugin-react';
// import config from './config/index'

const env = process.argv[process.argv.length - 1]
// const base = config[env]
export default defineConfig({
    base: './',
    build: {
        outDir: 'h5', //
        minify: 'terser', // 构建时是否进行代码压缩
    },
    plugins: [react()],
    css: {
        preprocessorOptions: {
        }
    },
    server: {
        port: 3001, // 开发环境启动的端口
        host: '0.0.0.0',
        proxy: {
            '/aaa': {
                // 当遇到 /api 路径时，将其转换成 target 的值，这里我们为了测试，写了新蜂商城的请求地址 http://127.0.0.1:8084/
                target: 'https://app.ebaytay.icu/',
                changeOrigin: true,
                rewrite: path => path.replace(/^\/aaa/, '') // 将 /api 重写为空
            }
        }
    },
    resolve: {
        alias: {
            '~': path.resolve(__dirname, './'), // 根路径
            '@': path.resolve(__dirname, './src') // src 路径
        }
    }
})
