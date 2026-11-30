/// 阅读 api.d.ts 查看文档
///<reference path="api.d.ts"/>

import * as path from 'path';
import { UglifyPlugin, CompilePlugin, ManifestPlugin, ExmlPlugin, ResSplitPlugin, CleanPlugin } from 'built-in';
import { OppogamePlugin } from './oppogame/oppogame';
import * as defaultConfig from './config';
import { SubPackagePlugin } from './wxgame/subpackage';

const config: ResourceManagerConfig = {

    buildConfig: (params) => {

        const { target, command, projectName, version } = params;

        let date:Date = new Date();
        let versionTime:string = date.getTime().toString();
        let agent:string = "oppo";//oppo小游戏
        let subPkg:boolean = false;//oppo小游戏分包

        console.log("开始发布 : " + agent + " 版本, versionTime", versionTime);

        const outputDir = `../${projectName}_oppogame`;
        let resOutDir =  `../${projectName}_oppogame_remote`;
        let localResOutDir =  `../${projectName}_oppogame`;

        if (command == 'build') {
            return {
                outputDir,
                commands: [
                    new CleanPlugin({ matchers: ["js", "resource"] }),
                    new CompilePlugin({ libraryType: "debug", defines: { DEBUG: true, RELEASE: false } }),
                    new ExmlPlugin('commonjs'), // 非 EUI 项目关闭此设置
                    new OppogamePlugin(),
                    new ManifestPlugin({ output: 'manifest.js' })
                ]
            }
        }
        else if (command == 'publish') {
            return {
                outputDir,
                commands: [
                    new CleanPlugin({ matchers: ["js", "resource"] }),
                    new CompilePlugin({ libraryType: "release", defines: { DEBUG: false, RELEASE: true } }),
                    new ExmlPlugin('commonjs2'), // 非 EUI 项目关闭此设置
                    new OppogamePlugin(),
                    new UglifyPlugin([{
                        sources: ["main.js"],
                        target: "main.min.js"
                    }
                    ]),
                    new ResSplitPlugin({
                        verbose:true, 
                        matchers:[
                            //留下打包到本地的文件
                            {from:"resource/gameEui.json", to:localResOutDir},
                            {from:"resource/default.res.json", to:localResOutDir},
                            //剔除的文件
                            {from:"resource/**", to:resOutDir}//
                        ]
                    }),
                    new ManifestPlugin({ output: 'manifest.js' })
                ]
            }
        }
        else {
            throw `unknown command : ${params.command}`;
        }
    },

    mergeSelector: defaultConfig.mergeSelector,

    typeSelector: defaultConfig.typeSelector
}



export = config;
