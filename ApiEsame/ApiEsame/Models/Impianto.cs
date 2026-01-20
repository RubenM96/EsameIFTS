using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ApiEsame.Models;


[Table("impianti")]
public class Impianto
{
    // ID, Nome_Parco, Latitudine, Longitudine, Capacita_Max_kW

    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("nome_parco")]
    [MaxLength(100)]
    public string? NomeParco { get; set; }

    [Column("latitudine")]
    public decimal? Latitudine { get; set; }

    [Column("longitudine")]
    public decimal? Longitudine { get; set; }

    [Column("capacita_max_kw")]
    public decimal? CapacitaMaxKw { get; set; }


}

