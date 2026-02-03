export default (app: any) => {
    const {INTEGER,STRING,DATE} = app.Sequelize;

    const Message = app.model.define('ykmaster_message',{
        id:{type:INTEGER,primaryKey:true,autoIncrement:true},
        username:{type:STRING(30),allowNull:false,
            reference:{
                model:'ykmaster_user',
                key:'username'
        }
        },
        content:{type:STRING(200),allowNull:false,},
        address:{type:STRING(15),allowNull:false},
        like_count:{type:INTEGER,defaultValue:0},
        created_at:DATE,
        updated_at:DATE
    })

    Message.associate = () => {
        app.model.Message.belongsTo(app.model.User,{
            foreignKey:'username',
            as:'User'
    })}

    return Message;
}