# Stack Overflow Question 76013324

- Question ID: 76013324
- Title: query eloquent and sql
- URL: https://stackoverflow.com/questions/76013324/query-eloquent-and-sql
- Question author: scorpions78
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I´m trying to create query that return "Number of companies that belong to the census" with laravel Eloquent or DB::raw()

i think that my query it´s `select count(censosEmpresas.empresa_cif) from censosEmpresas groupBy codigoCenso` similar it´s in mysql. My problem it´s that i´m using resolve with GraphQL and laravel and i don´t know if it´s correct because to extract this data i´m in activity table that it has a relationship with censos with column `censo_id` and censo has a relationship with `censosEmpresas` with column `codigoCenso`. i think that to build this query i need `leftJoin` and i´m building my query so:

    public function actividadesPorAplicacionConEmpresasCount($root, array $args, $context, $info)
    {
        $actividadId = $args["aplicacion_id"];
        //$countEmpresas = CensosEmpresas::groupBy('empresa_cif')->select('codigoCenso', \DB::raw('count(*) as totalEmpresas'))->where('codigoCenso', $aplicacionId)->get();
        $countEmpresas = Actividad::select(count('censosEmpresas.empresa_cif'))
                                    ->leftJoin('censos', 'id', 'actividades.censo_id')
                                    ->leftJoin('censosEmpresas', 'id', 'censosEmpresas.codigoCenso')
                                    ->where('censosEmpresas.codigoCenso', $actividadId)
                                    ->groupBy('codigoCenso');
    
        return $countEmpresas;
    }

but this, return en mi console:

    debugMessage: 
    "count(): Argument #1 ($value) must be of type Countable|array, string given"

I don´t know if i´m building my query correctly. My database structure it´s:

[![enter image description here][1]][1]

Thanks for readme and sorry for my bad english


  [1]: https://i.sstatic.net/wYNkj.png
