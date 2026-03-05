import express from 'express';
import companyRoutes from './routes/company.routes';
import productRoutes from './routes/product.routes';
import userRoutes from './routes/user.routes';
const app = express();
const port = 3000;
app.use(express.json());

app.use("/companies", companyRoutes)
app.use('/users', userRoutes)
app.use('/product',productRoutes )

app.listen(port, ()=>{
    console.log(`Servidor rodando na porta ${port}`);
})
