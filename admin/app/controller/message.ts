import {Controller} from 'egg';

const createRule = {
    username:{type:'string',required:true,min:1,max:15,trim: true,},
    content:{type:'string',required:true,min:1,max:200},
    address:{type:'string',required:true,min:1,max:15},
}
export default class MessageController extends Controller{
    public async create(){
        const {ctx} = this;
         console.log('app.utils:', ctx.app.utils); // 启动项目后看终端输出
        console.log('app.utils.rateLimit:', ctx.app.utils?.rateLimit);
        // Egg.js 在 mode: 'file' 下会自动解析
        // 文本字段在 ctx.request.body
        // 文件在 ctx.request.files
        ctx.validate(createRule, ctx.request.body);
        const {username, content, address} = ctx.request.body;
        const avatarFile = ctx.request.files?.[0];

         // 构建限流Key（核心：username + 分钟级时间戳）
        const now = new Date();
        const minuteKey = `${username}:message:${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}`;
         //  调用限流工具：每分钟最多3条
        const { success, count } = await ctx.app.utils.rateLimit.rateLimit(ctx.app, minuteKey, 3, 60);

        if (!success) {
            ctx.status = 429; // 请求过于频繁的HTTP状态码
            ctx.body = {
                code: 429,
                msg: `每分钟最多发送3条留言，你已发送3条，请1分钟后再试`,
                data: null,
            };
            return;
        }

        const result = await ctx.service.message.createMessage(username, content, address, avatarFile);
        ctx.body = result;
        ctx.status = 201;
    }

    public async list(){
        const {ctx} = this;
        const {page = 1, pageSize = 10} = ctx.query;
        const messages = await ctx.service.message.getMessages(Number(page), Number(pageSize));
        ctx.body = messages;
        ctx.status = 200;
    }

    public async addLike(){
        const {ctx} = this;
        const {messageId} = ctx.params;
        await ctx.service.message.AddLike(Number(messageId));
        ctx.status = 204;
    }

    public async deleteLike(){
        const {ctx} = this;
        const {messageId} = ctx.params;
        await ctx.service.message.DeleteLike(Number(messageId));
        ctx.status = 204;
    }

}