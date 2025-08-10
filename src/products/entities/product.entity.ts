import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema()
export class Product {
  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop()
  price: number;

  @Prop({
    type: Map,
    of: String,
    default: {},
  })
  specs: Record<string, string>;

  @Prop()
  image: string;

  @Prop({ default: Date.now() })
  createdAt: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
