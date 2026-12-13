create table public.baoli_bus_schedule (
  line smallint not null check (line in (11, 16)),
  departure_time time not null,
  return_time time not null,
  primary key (line, departure_time),
  check (departure_time < return_time and return_time < time '24:00'),
  check (extract(second from departure_time) = 0 and extract(second from return_time) = 0)
);

comment on column public.baoli_bus_schedule.departure_time is '小区发车时间（北京时间）';
comment on column public.baoli_bus_schedule.return_time is '地铁站返程时间（北京时间），11 号线仅供参考，随到随走';

alter table public.baoli_bus_schedule enable row level security;
revoke all on public.baoli_bus_schedule from public, anon, authenticated;
grant select on public.baoli_bus_schedule to anon, authenticated;
create policy "Read shuttle times" on public.baoli_bus_schedule
  for select to anon, authenticated using (true);

insert into public.baoli_bus_schedule (line, departure_time, return_time) values
  (16, '06:30', '06:45'),
  (16, '07:30', '07:45'),
  (16, '08:30', '08:45'),
  (16, '09:30', '09:45'),
  (16, '10:30', '10:45'),
  (16, '14:30', '14:45'),
  (16, '17:00', '17:15'),
  (16, '17:30', '17:45'),
  (16, '18:00', '18:15'),
  (16, '18:30', '18:45'),
  (11, '07:00', '07:15'),
  (11, '08:00', '08:15'),
  (11, '09:00', '09:15'),
  (11, '10:00', '10:15'),
  (11, '14:00', '14:10'),
  (11, '15:00', '15:10'),
  (11, '16:35', '16:45');
