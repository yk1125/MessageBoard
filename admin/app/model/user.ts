
export default (app: any) => {
    const { INTEGER,STRING,DATE } = app.Sequelize; 

    const User = app.model.define('ykmaster_user',{
        username:{type:STRING(30),primaryKey:true,allowNull:false,unique:true},
        AvatarUrl:{type:STRING(255),allowNull:true},
        created_at:DATE,
        updated_at:DATE
    },);

    return User;
}