function mapRequestToOrder(body) {
  return {
    orderId: body.numeroPedido,
    value: body.valorTotal,
    creationDate: body.dataCriacao,
    items: body.items.map((item) => ({
      productId: item.idItem,
      quantity: item.quantidadeItem,
      price: item.valorItem
    }))
  };
}

function mapOrderToResponse(order) {
  return {
    id: order._id,
    orderId: order.orderId,
    value: order.value,
    creationDate: order.creationDate,
    items: order.items
  };
}

module.exports = {
  mapRequestToOrder,
  mapOrderToResponse
};
