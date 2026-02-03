import {Application} from 'egg';

export default (app: Application) => {
    app.beforeStart(async() => {
        await app.model.sync({alter:true});

        console.log('数据库同步完成');
    })
}