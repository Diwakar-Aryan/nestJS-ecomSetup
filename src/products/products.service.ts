import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PaginationService } from 'src/common/pagination/pagination.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productRepository: Model<Product>,
    private readonly paginationService: PaginationService
  ) { }

  create(createProductDto: CreateProductDto): Promise<Product> {
    const createdProduct = new this.productRepository(createProductDto);
    return createdProduct.save()
  }

  findAll() {
    const products = this.productRepository.find({}).lean
    const totalProducts = products.length
    const meta = this.paginationService.getPaginationMeta(1, 10, totalProducts)
    return {
      products, meta
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
