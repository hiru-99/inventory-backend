import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductVariant } from './product-variant.entity';
import { ProductsService } from 'src/products/products.service';

@Injectable()
export class ProductVariantsService {
    constructor(
    @InjectRepository(ProductVariant) private productVariantRepository: Repository<ProductVariant>,
    private readonly productService: ProductsService,
  ) {}

  async findByProduct(productId: number) {
    return this.productVariantRepository.find({ where: { product: { id: productId } }, relations: ['stocks'] });
  }

  async create(productId: number, name: string) {
    const product = await this.productService.findOne(productId);
    return this.productVariantRepository.save(this.productVariantRepository.create({ name, product }));
  }

  async update(id: number, name: string) {
    const variant = await this.productVariantRepository.findOneBy({ id });
    if (!variant) throw new NotFoundException(`Variant ${id} not found`);
    variant.name = name;
    return this.productVariantRepository.save(variant);
  }

  async remove(id: number): Promise<boolean> {
    await this.productVariantRepository.delete(id);
    return true;
  }
}