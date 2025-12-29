using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PartnerSystemAPI.Data;
using PartnerSystemAPI.Models;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

namespace PartnerSystemAPI.Controllers
{
    [Authorize(Roles = "Partner")]
    [ApiController]
    [Route("api/partner")]
    public class PartnerController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PartnerController(AppDbContext context)
        {
            _context = context;
        }

        // ===============================
        // ADD SELLER (BLOCKED BY DEFAULT)
        // ===============================
        [HttpPost("add-seller")]
        public async Task<IActionResult> AddSeller(Partner seller)
        {
            if (seller.Role != "Seller")
                return BadRequest("Role must be Seller");

            if (seller.CommissionRate == null)
                return BadRequest("Commission is required for Seller");

            seller.IsBlocked = true;

            _context.Partners.Add(seller);
            await _context.SaveChangesAsync();

            return Ok(seller);
        }
        // [HttpPost("add-seller")]
        // public async Task<IActionResult> AddSeller(Partner seller)
        // {
        //     if (seller.Role != "Seller")
        //         return BadRequest("Role must be Seller");

        //     if (await _context.Partners.AnyAsync(p => p.Email == seller.Email))
        //         return BadRequest("Seller already exists");

        //     int partnerId = int.Parse(
        //         User.FindFirstValue(ClaimTypes.NameIdentifier)!
        //     );

        //     seller.ParentUserId = partnerId;
        //     seller.PasswordHash = BCrypt.Net.BCrypt.HashPassword(seller.PasswordHash);
        //     seller.IsBlocked = true; // BLOCKED BY DEFAULT
        //     seller.CreatedAt = DateTime.UtcNow;

        //     _context.Partners.Add(seller);
        //     await _context.SaveChangesAsync();

        //     return Ok(seller);
        // }

        // ===============================
        // GET MY SELLERS
        // ===============================
        [HttpGet("sellers")]
        public async Task<IActionResult> GetMySellers()
        {
            int partnerId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var sellers = await _context.Partners
                .Where(p => p.Role == "Seller" && p.ParentUserId == partnerId)
                .ToListAsync();

            return Ok(sellers);
        }

        // ===============================
        // BLOCK / UNBLOCK SELLER
        // ===============================
        [HttpPut("toggle-block/{sellerId}")]
        public async Task<IActionResult> ToggleSellerBlock(int sellerId)
        {
            int partnerId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var seller = await _context.Partners.FirstOrDefaultAsync(s =>
                s.Id == sellerId &&
                s.ParentUserId == partnerId &&
                s.Role == "Seller"
            );

            if (seller == null)
                return Unauthorized("Not your seller");

            seller.IsBlocked = !seller.IsBlocked;
            await _context.SaveChangesAsync();

            return Ok(seller);
        }
    }
}