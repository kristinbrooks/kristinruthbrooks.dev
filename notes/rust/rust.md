# Rust Language (notes from Frontend Masters Intro to Rust Workshop)

* can't compile for different systems, with out compiling on that system (i.e. no compiling for windows from mac and vice versa)

## Why to use?

* like an upgrade to C and C++
* "most loved programming language" 2016-2020 on stackoverflow

## Why not to use?

* big language - lots to learn!
* smaller ecosystem than C/C++ (but it has an FFI-Foreign Function Interface)
* slower iteration cycle than most languages
    * strict compiler
    * satisfying ("fighting") the borrow checker      
    * slow compile times for full builds
    * tests can take a while to build
* safer than C++, but less safe than pure FP    

# PART 1

## Primitives

### Strings

* string interpolation supported by `println`, `format!`, `panic!`(nothing after a panic will run, not like catching an error) specifically -- doesn't work everywhere

### Floats 

* dividing by 0, gives infinity (no panic)

#### Mutability

* `let` works, by default, like JS's `const` -- immutable
* can use `let mut` to make it mutable (less common)
        
********** find placement locations from slides ************** 
    
        ## Functions
        
        *********** macros? vs function calls (vs traits?) ****************
          * more flexible, but can't be passed around like functions (rust has first class functions 
        
        ## Type Annotations
        
        * statically typed
        * will never infer the wrong type, will make you specify if it's unsure
        * when writing functions must specify types of inputs and return

#### Sizes

* f64
* f32

### Integers

* dividing by 0 causes a panic

#### Sizes

* signed
  * `i8`
  * `i16`
  * `i32`
  * `i64`
  * `i128`
* unsigned 
  * `u8`
  * `u16`
  * `u32`
  * `u64`
  * `u128`  
  * `char` - a `u32` that's been Unicode validated
* packages available for arbitrary ints, but shouldn't really need anything bigger than `i128` or `u128`

#### Converting Numbers with `as`

* can't mix signed and unsigned

### Booleans

* can use `as` 
  * `true as u8` evaluates to 1 
  * `false as u8` evaluates to 0
* `1 == 2` evaluates `false`
* no truthiness in rust -- only strict true and false

#### Conditionals

* `if` can be used like a ternary, no separate syntax

##### Statements and Expressions

* if last line in function is an expression, automatically returned (must follow statements --- if multiple expressions need `return`)

# PART 2

* everything in this part is copy by value

## Tuples

### Unit

## Structs

## Arrays

* fixed length
* can iterate (not with tuples and structs)

## Memory

* bits
* bytes

