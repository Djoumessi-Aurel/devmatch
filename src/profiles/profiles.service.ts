import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

type Profile = {id: number} & CreateProfileDto;

@Injectable()
export class ProfilesService {
  
  // fake data for testing
  private profiles : Profile[] = [
    {
      id: 1,
      name: 'John Doe',
      description: 'Software Engineer'
    },
    {
      id: 2,
      name: 'Jane Doe',
      description: 'Product Manager'
    },
    {
      id: 3,
      name: 'Bob Smith',
      description: 'Designer'
    },
    {id: 4,
      name: 'Alice Johnson',
      description: 'Data Scientist'
    }
  ];

  create(createProfileDto: CreateProfileDto) {
    const newProfile : Profile = {
      // new id = maximal id + 1
      id: this.profiles.length > 0 ? Math.max(...this.profiles.map(profile => profile.id)) + 1 : 1,
      ...createProfileDto
    };
    this.profiles.push(newProfile);
    return newProfile;
  }

  findAll() {
    return this.profiles;
  }

  findOne(id: number) {
    const profile = this.profiles.find(profile => profile.id === id);
    if (!profile) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }
    return profile;
  }

  update(id: number, updateProfileDto: UpdateProfileDto) {
    const profile = this.profiles.find(profile => profile.id === id);
    if (!profile) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }
    profile.name = updateProfileDto?.name || profile.name;
    profile.description = updateProfileDto?.description || profile.description;    
    return profile;
  }

  remove(id: number) {
    const profileIndex = this.profiles.findIndex(profile => profile.id === id);
    if (profileIndex === -1) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }
    this.profiles.splice(profileIndex, 1);    
    return { message: `Profile with ID ${id} has been removed` };
  }
}
