module.exports=({env})=>({connection:{
 client:'mysql',
 connection:{host:env('MYSQLHOST'),port:env.int('MYSQLPORT',3306),database:env('MYSQLDATABASE'),
 user:env('MYSQLUSER'),password:env('MYSQLPASSWORD'),charset:'utf8mb4'},
 pool:{min:0,max:6},acquireConnectionTimeout:60000
}})
