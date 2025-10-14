import { Brand } from 'src/brands/entities/brand.entity'
import { v4 as uuid } from 'uuid'

export const BRAND_SEED: Brand[] = [
  {
    id: uuid(),
    name: "Chevrolet",
  },
  {
    id: uuid(),
    name: "Honda",
  },
  {
    id: uuid(),
    name: "Ford",
  }
] 