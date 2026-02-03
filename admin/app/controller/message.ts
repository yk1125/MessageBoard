import {Controller} from 'egg';

const createRule = {
    username:{type:'string',required:true,min:1,max:15},
    content:{type:'string',required:true,min:1,max:200},
    address:{type:'string',required:true,min:1,max:15},
}
export default class MessageController extends Controller{
    public async create(){
        const {ctx} = this;

        // Egg.js 在 mode: 'file' 下会自动解析
        // 文本字段在 ctx.request.body
        // 文件在 ctx.request.files
        ctx.validate(createRule, ctx.request.body);
        const {username, content, address} = ctx.request.body;
        const avatarFile = ctx.request.files?.[0];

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