namespace PartnerSystemAPI.Models
{
    public class Software
    {
        public int Id { get; set; }

        public string? Name { get; set; } = null!;
        public string? Description { get; set; }
        public decimal Price { get; set; }

        public bool IsActive { get; set; } = true;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}