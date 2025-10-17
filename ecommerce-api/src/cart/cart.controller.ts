import { Body, Controller, Delete, Get, Param, Post, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('cart')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  get(@Req() req: any) {
    return this.cartService.getCart(req.user.userId);
  }

  @Post('items/:productId')
  add(
    @Req() req: any,
    @Param('productId') productId: string,
    @Body('quantity') quantity: number,
  ) {
    return this.cartService.addItem(req.user.userId, productId, Number(quantity));
  }

  @Delete('items/:productId')
  remove(@Req() req: any, @Param('productId') productId: string) {
    return this.cartService.removeItem(req.user.userId, productId);
  }

  @Delete('clear')
  clear(@Req() req: any) {
    return this.cartService.clear(req.user.userId);
  }

  @Get('totals')
  totals(@Req() req: any) {
    return this.cartService.totals(req.user.userId);
  }
}
