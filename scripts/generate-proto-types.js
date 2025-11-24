#!/usr/bin/env node

import path from 'path';
import fs from 'fs';
import { pbjs, pbts } from 'protobufjs-cli';

// 定义目录路径 - ES模块兼容方式 (Windows兼容)
const __filename = import.meta.url.replace('file:///', ''); // 移除 'file:///' 前缀
const __dirname = path.dirname(__filename);
const PROTO_DIR = path.resolve(__dirname, '../src/proto');
const OUTPUT_DIR = path.resolve(__dirname, '../src/types/proto');

// 确保输出目录存在
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`Created output directory: ${OUTPUT_DIR}`);
}

// 使用protobufjs API生成TypeScript类型
async function generateTypeScriptTypes() {
    try {
        console.log('Starting protobuf TypeScript generation using protobufjs API...');

        const staticOutputDir = path.resolve(OUTPUT_DIR, 'static');
        if (!fs.existsSync(staticOutputDir)) {
            fs.mkdirSync(staticOutputDir, { recursive: true });
        }

        const bundlePath = path.join(staticOutputDir, 'bundle.js');
        const typesPath = path.join(staticOutputDir, 'bundle.d.ts');

        // 获取所有proto文件
        const protoFiles = fs.readdirSync(PROTO_DIR)
            .filter(file => file.endsWith('.proto'))
            .map(file => path.join(PROTO_DIR, file));

        console.log(`Found proto files: ${protoFiles.join(', ')}`);

        // 使用pbjs生成JavaScript模块（使用ES模块格式）
        console.log('Generating JavaScript bundle (ES module format)...');
        await new Promise((resolve, reject) => {
            pbjs.main([
                '-t', 'static-module',
                '-w', 'es6',
                '-o', bundlePath,
                ...protoFiles
            ], (error) => {
                if (error) {
                    reject(error);
                } else {
                    console.log(`JavaScript bundle generated at: ${bundlePath}`);
                    resolve(undefined);
                }
            });
        });

        // 使用pbts生成TypeScript定义
        console.log('Generating TypeScript definitions...');
        await new Promise((resolve, reject) => {
            pbts.main([
                '-o', typesPath,
                bundlePath
            ], (error) => {
                if (error) {
                    reject(error);
                } else {
                    console.log(`TypeScript definitions generated at: ${typesPath}`);
                    resolve(undefined);
                }
            });
        });

        console.log('\n✅ TypeScript types generation completed successfully!');
        console.log(`Output files are in: ${staticOutputDir}`);
        console.log('\nTo use these types in your project:');
        console.log(`import type { ${'genpilot.common'} } from '@/types/proto/static/bundle';`);

    } catch (error) {
        console.error('❌ Error generating TypeScript types:', error);
        process.exit(1);
    }
}

// 执行生成
generateTypeScriptTypes();
