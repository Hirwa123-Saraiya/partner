using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using PartnerSystemAPI.Data;
using PartnerSystemAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace PartnerSystemAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(string email, string password)
        {
            var partner = await _context.Partners
                .FirstOrDefaultAsync(p => p.Email == email);

            if (partner == null)
                return Unauthorized("Invalid credentials");

            if (!BCrypt.Net.BCrypt.Verify(password, partner.PasswordHash))
                return Unauthorized("Invalid credentials");

            if (partner.IsBlocked)
                return Unauthorized("Account is blocked");

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, partner.Id.ToString()),
                new Claim(ClaimTypes.Role, partner.Role)
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes("THIS_IS_A_SUPER_SECRET_KEY_12345")
            );

            var token = new JwtSecurityToken(
                claims: claims,
                expires: DateTime.Now.AddHours(2),
                signingCredentials:
                    new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
            );

            return Ok(new
            {
                token = new JwtSecurityTokenHandler().WriteToken(token),
                user = partner
            });
        }
    }
}