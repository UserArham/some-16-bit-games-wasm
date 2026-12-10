(module
  ;; WebPlatformer physics core. Positions are measured in canvas pixels.
  (global $x (mut f32) (f32.const 80))
  (global $y (mut f32) (f32.const 390))
  (global $vx (mut f32) (f32.const 0))
  (global $vy (mut f32) (f32.const 0))
  (global $left (mut i32) (i32.const 0))
  (global $right (mut i32) (i32.const 0))
  (global $grounded (mut i32) (i32.const 1))
  (global $gravity (mut f32) (f32.const 1250))
  (global $max-speed (mut f32) (f32.const 280))
  (global $accel (mut f32) (f32.const 1800))
  (global $friction (mut f32) (f32.const 0.82))

  (func (export "set_input") (param $l i32) (param $r i32)
    local.get $l global.set $left
    local.get $r global.set $right)
  (func (export "jump")
    (if (global.get $grounded)
      (then
        (f32.const -520) global.set $vy
        (i32.const 0) global.set $grounded)))
  (func (export "update") (param $dt f32)
    (if (global.get $left)
      (then
        (global.get $vx) (global.get $accel) (local.get $dt) (f32.mul) (f32.sub)
        global.set $vx))
    (if (global.get $right)
      (then
        (global.get $vx) (global.get $accel) (local.get $dt) (f32.mul) (f32.add)
        global.set $vx))
    (if (i32.and (i32.eqz (global.get $left)) (i32.eqz (global.get $right)))
      (then (global.get $vx) (global.get $friction) (f32.mul) global.set $vx))
    (if (f32.gt (global.get $vx) (global.get $max-speed))
      (then (global.get $max-speed) global.set $vx))
    (if (f32.lt (global.get $vx) (f32.neg (global.get $max-speed)))
      (then (f32.neg (global.get $max-speed)) global.set $vx))
    (global.get $vy) (global.get $gravity) (local.get $dt) (f32.mul) (f32.add)
    global.set $vy
    (global.get $x) (global.get $vx) (local.get $dt) (f32.mul) (f32.add)
    global.set $x
    (global.get $y) (global.get $vy) (local.get $dt) (f32.mul) (f32.add)
    global.set $y)
  (func (export "land") (param $top f32)
    local.get $top global.set $y
    (f32.const 0) global.set $vy
    (i32.const 1) global.set $grounded)
  (func (export "set_y") (param $value f32)
    local.get $value global.set $y)
  (func (export "set_x") (param $value f32)
    local.get $value global.set $x)
  (func (export "set_vy") (param $value f32)
    local.get $value global.set $vy)
  (func (export "set_grounded") (param $value i32)
    local.get $value global.set $grounded)
  (func (export "get_x") (result f32) global.get $x)
  (func (export "get_y") (result f32) global.get $y)
  (func (export "get_vx") (result f32) global.get $vx)
  (func (export "get_vy") (result f32) global.get $vy)
  (func (export "is_grounded") (result i32) global.get $grounded)
  (func (export "reset")
    (f32.const 80) global.set $x
    (f32.const 390) global.set $y
    (f32.const 0) global.set $vx
    (f32.const 0) global.set $vy
    (i32.const 0) global.set $left
    (i32.const 0) global.set $right
    (i32.const 1) global.set $grounded))
