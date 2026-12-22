# Stack Overflow Question 76013324 — Answers

- Question ID: 76013324
- Question title: query eloquent and sql
- Question URL: https://stackoverflow.com/questions/76013324/query-eloquent-and-sql
- Question author: scorpions78
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76013814
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76013324/query-eloquent-and-sql/76013814#76013814
- Question author: scorpions78

### Answer Markdown

You need to pass the SUM, COUNT, AVG and other SQL functions as text to the Eloquent translator. This is called "raw SQL". It's important to know that you're responsible for the syntax correctness of SQL commands passed in this form!

In your original code, you told PHP to pass the character count of a string (`'censosEmpresas.empresa_cif'`) to the "select" function, using the PHP `count()` function.

However, what you need to pass to the function is a text string indicating the number of rows in the `censosEmpresas.empresa_cif` column. The `select()` function is not suitable for this, because if you use `select("count(censosEmpresas.empresa_cif)")`, you would immediately get an error message saying that the column named `count(censosEmpresas.empresa_cif)` cannot be found.

Instead, you need to pass the calculation request in RAW SQL format: `selectRaw("count(censosEmpresas.empresa_cif)")`. This way, the Eloquent will literally insert `count(censosEmpresas.empresa_cif)` after the select keyword, and when the SQL is executed, you'll get the result back.

More information: https://laravel.com/docs/10.x/queries#selectraw

Example:

```php
Model::selectRaw("count(censosEmpresas.empresa_cif)");
```

Rewriting your original code:

```php
public function actividadesPorAplicacionConEmpresasCount($root, array $args, $context, $info)
{
    $actividadId = $args["aplicacion_id"];
    //$countEmpresas = CensosEmpresas::groupBy('empresa_cif')->select('codigoCenso', \DB::raw('count(*) as totalEmpresas'))->where('codigoCenso', $aplicacionId)->get();
    $countEmpresas = Actividad::selectRaw("count(censosEmpresas.empresa_cif)")
                                ->leftJoin('censos', 'id', 'actividades.censo_id')
                                ->leftJoin('censosEmpresas', 'id', 'censosEmpresas.codigoCenso')
                                ->where('censosEmpresas.codigoCenso', $actividadId)
                                ->groupBy('codigoCenso');

    return $countEmpresas;
}
```
