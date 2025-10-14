import { Injectable } from '@nestjs/common';
import { CarsService } from 'src/cars/cars.service';
import { BrandsService } from '../brands/brands.service';
import { CARD_SEED } from './data/cars.seed';
import { BRAND_SEED } from './data/brand.seed';

@Injectable()
export class SeedService {
  
  constructor(
    private readonly carsService: CarsService,
    private readonly brandsService: BrandsService
  ){}
  
  populateDB() {
    this.carsService.fillCarsWithSeedData(CARD_SEED)
    this.brandsService.fillBrandsWithSeedData(BRAND_SEED)
    return 'SEED executed'
  }

}
