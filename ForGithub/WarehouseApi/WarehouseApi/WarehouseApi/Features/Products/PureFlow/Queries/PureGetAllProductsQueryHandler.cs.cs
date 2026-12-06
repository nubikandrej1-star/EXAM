using Microsoft.EntityFrameworkCore;
using WarehouseApi.Common.PureCqrs;
using WarehouseApi.Data;
using WarehouseApi.Features.Products.DTOs;

namespace WarehouseApi.Features.Products.Queries;

public class PureGetAllProductsQueryHandler
    : IQueryHandler<PureGetAllProductsQuery, List<ProductDto>>
{
    private readonly WarehouseDbContext _context;

    public PureGetAllProductsQueryHandler(WarehouseDbContext context)
    {
        _context = context;
    }

    public async Task<List<ProductDto>> HandleAsync(
        PureGetAllProductsQuery query,
        CancellationToken token = default)
    {
        return await _context.Products
            .AsNoTracking()
            .Select(p => new ProductDto
            {
                Id = p.Id,
                Name = p.Name,
                Sku = p.Sku,
                Description = p.Description,
                Price = p.Price,
                StockQuantity = p.StockQuantity,
                Category = p.Category,
                IsActive = p.IsActive,
                CreatedAt = p.CreatedAt,
                UpdatedAt = p.UpdatedAt
            })
            .ToListAsync(token);
    }
}