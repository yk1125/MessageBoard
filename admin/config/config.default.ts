import { EggAppConfig, EggAppInfo, PowerPartial } from 'egg';

export default (appInfo: EggAppInfo) => {
    const config = {} as PowerPartial<EggAppConfig>;

    config.keys = appInfo.name + 'yk_master';

    config.middleware = ['errorHandler'];

    config.errorHandler = {
        match: '/api',
    }

    config.security = {
        csrf:{
            enable:false
        }
    }

    config.sequelize = {
        dialect: 'mysql',
        host: 'localhost',
        port: 3306,
        database: 'ykmaster_message_board',
        username: 'root',
        password: '123456',
        dialectOptions: {
            charset: 'utf8mb4'
        },
        define: {
            timestamps: true,
            underscored: true,
            charset: 'utf8mb4',
            collate: 'utf8mb4_unicode_ci',
        },
        timezone: '+08:00',
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000,
        },
    };
    config.cluster = {
        listen: {
            port: 9980,
        }
    }

    config.multipart = {
        mode: 'file',
        fileSize: '10mb',
    }

    config.static = {
        prefix: '/public/',
        dir: appInfo.baseDir + '/app/public'
    }

    return {
        ...config
    };
}

