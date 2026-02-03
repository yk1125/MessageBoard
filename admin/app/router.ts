import {Application} from 'egg';

export default (app: Application) => {
    const {router, controller} = app;

    router.post('/api/messages/create', controller.message.create);
    router.get('/api/messages/list', controller.message.list);
    router.put('/api/messages/:messageId/like', controller.message.addLike);
    router.delete('/api/messages/:messageId/like', controller.message.deleteLike);
}