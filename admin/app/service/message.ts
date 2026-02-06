import {Service} from 'egg';
import * as path from 'path';
import * as fs from 'fs';

export default class MessageService extends Service {
    //发布留言
    async createMessage(username: string, content: string, address: string, avatarFile?: any) {
        //1.处理图片上传
        const {ctx} = this;
        //ctx.origin 获取当前请求的源地址:完整域名+端口号
        let avatarUrl = `https://772f420.r10.cpolar.top/public/static/default-avatar.jpg`;

        if(avatarFile){
            try{
                //文件校验
                const extname = path.extname(avatarFile.filename);
                const allowedExts = ['.jpg','.jpeg','.png'];
                const allowedSize = 10 * 1024 * 1024; //10MB
                if(!allowedExts.includes(extname.toLowerCase())){
                    throw new Error('仅支持上传png\\jpg\\jpeg格式的头像文件');
                }
                if(avatarFile.size > allowedSize){
                    throw new Error('头像大小不能超过10MB');
                }
                //生成唯一文件名
                const filename = `${Date.now()}_${Math.random().toString(36).substring(2)}${extname}`;
                //拼接目标存储路径
                const uploadDir = path.join(ctx.app.baseDir,'app/public/uploads/avatars');
                const targetPath = path.join(uploadDir,filename);

                //确保上传目录存在
                if(!fs.existsSync(uploadDir)){
                    fs.mkdirSync(uploadDir,{recursive:true});
                }

                //将文件从临时目录移动到目标目录
                fs.copyFileSync(avatarFile.filepath, targetPath);

                //拼接访问url
                avatarUrl = `https://772f420.r10.cpolar.top/public/uploads/avatars/${filename}`;
            }catch(err){
                ctx.logger.error('头像上传失败:',err);
                throw new Error('头像上传失败');
            }
        }

        //2.如果是第一次发送,存入用户信息
        const existingUser = await this.ctx.model.User.findOne({where:{username}});
        if(!existingUser){
        const user = await this.ctx.model.User.create({
            username,
            AvatarUrl: avatarUrl,
        })} else{
            //更新头像地址
            await this.ctx.model.User.update({AvatarUrl:avatarUrl},{where:{username}});
        }
        //3.存入留言信息
        const message = await this.ctx.model.Message.create({
            username,
            content,
            address,
        });
        return {message};
    }

    //获取留言
    async getMessages(page = 1,pageSize = 10){
        const offset = (page-1)*pageSize;
        const {count,rows} = await this.ctx.model.Message.findAndCountAll({
            include:[{
                model:this.ctx.model.User,
                as:'User',
                attributes:['username','AvatarUrl']
            }],
            limit:pageSize,
            offset,
            order:[['createdAt','DESC']]
        });
        return {total:count,messages:rows};
    }

    //点赞
    async AddLike(messageId: number) {
        const message = await this.ctx.model.Message.findByPk(messageId);
        if(message){
            await message.update({like_count: message.like_count + 1});
        }
    }
    //取消点赞
    async DeleteLike(messageId: number) {
        const message = await this.ctx.model.Message.findByPk(messageId);
        if(message && message.like_count > 0){
            await message.update({like_count: message.like_count - 1});
        }
    }
}
