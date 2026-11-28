import { Controller, Get } from '@nestjs/common';

@Controller('tickets')
export class TicketsController {
    @Get()
    findAll() {
        return [1, 2, 3, 4, "Shifat"];
    }
}
