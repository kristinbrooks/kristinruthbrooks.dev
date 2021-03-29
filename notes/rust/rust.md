# 'Introduction to the Rust Programming Language' Workshop from Frontend Masters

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

## Misc.

* can't compile for different systems, with out compiling on that system (i.e. no compiling for windows from mac and vice versa)
* no classes, prototypes, or inheritance
* can create your own iterables and define how to iterate

# PART 1

## Strings

* string interpolation supported by `println`, `format!`, `panic!`(nothing after a panic will run, not like catching an error) specifically -- doesn't work everywhere

## Floats 

* dividing by 0, gives infinity (no panic)

### Mutability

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

### Sizes

* f64
* f32

## Integers

* dividing by 0 causes a panic

### Sizes

* signed:
  * `i8`
  * `i16`
  * `i32`
  * `i64`
  * `i128`
* unsigned: 
  * `u8`
  * `u16`
  * `u32`
  * `u64`
  * `u128`  
  * `char` - a `u32` that's been Unicode validated
* packages are available for arbitrary ints, but shouldn't really need anything bigger than `i128` or `u128`

### Converting Numbers with `as`

* can't mix signed and unsigned

## Booleans

* can use `as` 
  * `true as u8` evaluates to 1 
  * `false as u8` evaluates to 0
* `1 == 2` evaluates `false`
* no truthiness in rust -- only strict true and false

### Conditionals

* `if` can be used like a ternary, no separate syntax

## Statements and Expressions

* if last line in function is an expression, automatically returned (must follow statements --- if multiple expressions need `return`)

# PART 2

* everything in this part is copy by value

## Tuples

* can have mixed types

### Unit

## Structs

* can have mixed types
* possible to put functions in a struct, but not straight forward

## Arrays

* no mixed types
* fixed length
* can iterate (tuples and structs not iterable -- over values or fields)

## Memory

* bits
* bytes

# Part 3

## Emnums

* type goes after `enum`, then assign variants
* ```rust
  enum Color {
    Green,
    Yellow,
    Red,
  }
  ```
*  can have Custom variants
  ```rust

  ```

## Pattern Matching

* `match` works kind of like `switch` in other languages
* can use `match` as an expression (like with `if` earlier) -- must cover every variant or use a catch all pattern or you will get a compiler error

## Methods

************* functions vs methods? **************** 
************* impl? ***************
* chainable

### Self

## Type Parameters

### Option

* built into the standard library
* ```rust
  enum Option<T> {
    None,
    Some(T),
  }
  ```
### Result

*

# Part 4

## Vectors

* everything must be explicitly typed

## Usize

## Vectors vs Arrays

* can use a `for` loop with either
* the tradeoffs here set the stage for **the biggest factor** in language performance because vectors have dynamic 
  length--- comes down to heap vs stack memory 
  
### The Stack

#### Without a Return

#### With a Return

### The Heap

# Part 5

## Manual Memory Management

* rust doesn't ask us to manage memory manually
* it figures out when to deallocate memory so there are no 'use-after-free' or 'double free' issues
  * use-after_free
  * double free
* can cause safety issues

## Automatic Memory Management

### Garbage Collection

* most popular languages have this
* has more overhead
* can cause slowdowns while garbage collecting

### How Rust Does It

* deallocates when goes out of scope
* if want to force it to deallocate earlier you can put things in stand alone `{}` -- stand alone scope for memory allocation

## Ownership

* an 'owner' is assigned to a scope -- it can be transferred (called a 'move')
* this allows for the transfer ownership when you return something so the memory isn't deallocated when the function 
  with the return completes
  
### Use-after-move Compiler Error

* once you pass ownership it's gone, but you can assign to a new variable (rebind)

## `.clone()` 

* deep copy
* pass clone instead so original ownership is maintained -- avoids the use-after-move compiler error
* clones use more memory/sacrifices performance 

# Part 6

## Borrowing

## Mutable References

### Restrictions

## Slices

* doesn't own the elements, just references them

# Part 7

## Lifetimes

## Annotations

## Elision

## The Static Lifetime

