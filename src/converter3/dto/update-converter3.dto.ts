import { PartialType } from '@nestjs/mapped-types';
import { CreateConverter3Dto } from './create-converter3.dto.js';

export class UpdateConverter3Dto extends PartialType(CreateConverter3Dto) {}
