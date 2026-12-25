SELECT
-- get team id + name and name them something short 'n sweet
    t.id AS team_id,
    t.name AS team_name,

    -- added coalesce to give an empty string if there's no players
    COALESCE(p.fname || ' ' || p.lname, '') AS fullname,

    -- get weight from players
    p.weight,

    CASE
        WHEN p.weight > 200 THEN 'Heavy'
        ELSE 'Medium'

        -- give us a more descriptive column name
    END AS weight_class
FROM
    teams t

    -- include all teams even if no players on a team
LEFT JOIN
    players p ON t.id = p.team_id

    
ORDER BY
    p.weight ASC;
