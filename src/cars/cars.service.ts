import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Car } from './interfaces/car.interface';
import { CreateCarDto, UpdateCarDto } from './dto';

@Injectable()
export class CarsService {

  private cars: Car[] = [
    // { id: uuidv4(), brand: 'Toyota', model: 'Corolla' },
    // { id: uuidv4(), brand: 'Honda', model: 'Civic' },
    // { id: uuidv4(), brand: 'Ford', model: 'Focus' },
  ];

  findAll() {
    return this.cars;
  }

  findById(id: string): Car {
    const car = this.cars.find(car => car.id === id);
    if (!car) throw new NotFoundException('Id no encontrado');
    return car;
  }

  create(createCarDto: CreateCarDto): Car {
    const newCar: Car = {
      id: uuidv4(),
      ...createCarDto,
    };
    this.cars.push(newCar);
    return newCar;
  }

  update(id: string, updateCarDto: UpdateCarDto){
    let carDB = this.findById(id)

    //id param if equal to id url?
    if(updateCarDto.id && updateCarDto.id !== id)
      throw new BadRequestException('Car id is not valid')

    //save car in local data
    this.cars = this.cars.map( car => {
      if(car.id === id){
        carDB = {
          ...carDB,
          ...updateCarDto,
          id,
        }
        return carDB
      }
      return car;
    })
    return carDB;
  }

  delete(id: string){
    let carDB = this.findById(id)
    if(!carDB) throw new BadRequestException('Car id is not valid')
    this.cars = this.cars.filter( car => car.id !== id )
  }

  fillCarsWithSeedData ( cars: Car[] ) {
    this.cars = cars;
  }


}
