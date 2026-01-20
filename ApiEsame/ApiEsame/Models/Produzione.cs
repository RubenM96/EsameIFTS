using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ApiEsame.Models;

[Table("produzione")]
public class Produzione
{

    // ID, ID_Impianto, Data, kWh_Prodotti, Ore_Funzionamento

    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_impianto")]
    public int IdImpianto { get; set; }

    [Column("data")]
    public DateTime Data { get; set; }

    [Column("kwh_prodotti")]
    public decimal? KwhProdotti { get; set; }

    [Column("ore_funzionamento")]
    public decimal? OreFunzionamento { get; set; }
}
