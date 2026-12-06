import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Ticket } from './ticket.interface.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { UpdateTicketDto } from './dto/update-ticket.dto.js';

@Injectable()
export class TicketsService {
    private readonly ticekts: Ticket[] = [

        {
            id: 1,
            subject: "Cannot login to account",
            description: "User cannot access the dashboard after login",
            priority: "high",
            status: "open",
            createdAt: "2026-09-01T10:00:00.0002"
        },
        {
            id: 2,
            subject: "Payment failed!",
            description: "Cannot payment fails at the checkout step!",
            priority: "medium",
            status: "open",
            createdAt: "2026-09-01T11:30:00.0002"
        },
        {
            id: 3,
            subject: "Invoice download not working!",
            description: "Invoice PDF download returns an empty file.",
            priority: "low",
            status: "closed",
            createdAt: "2026-09-01T12:45 :00.0002"
        }
    ];

    private nextTicketId = 4;

    findAll(status?: Ticket['status'], priority?: Ticket['priority']) {
        let ticekts = this.ticekts;

        if (status) {
            ticekts = ticekts.filter((ticket) => ticket.status === status)
        }

        if (priority) {
            ticekts = ticekts.filter((ticket) => ticket.priority === priority)
        }

        return ticekts;
    }

    findOne(id: number) {
        const ticket = this.ticekts.find((ticket) => ticket.id === id);

        if (!ticket) {
            throw new NotFoundException(`Ticket with ID ${id} not found!`)
        }

        return ticket;
    }

    create(CreateTicketDto: CreateTicketDto) {
        const ticket: Ticket = {
            id: this.nextTicketId++,
            subject: CreateTicketDto.subject,
            description: CreateTicketDto.description,
            priority: CreateTicketDto.priority,
            status: 'open',
            createdAt: new Date().toISOString(),
        }

        this.ticekts.push(ticket);

        return ticket;
    }

    update(id: number, updateTicketDto: UpdateTicketDto) {
        const ticket = this.findOne(id);

        if (ticket.status === 'closed') {
            throw new BadRequestException('Closed ticket cannot be updated!');
        }

        Object.assign(ticket, updateTicketDto)

        return ticket;
    }

    closeTicket(id: number) {
        const ticket = this.findOne(id);

        if (ticket.status === 'closed') {
            throw new BadRequestException('Ticket is already closed');
        }

        ticket.status = 'closed';

        return ticket;
    }
}