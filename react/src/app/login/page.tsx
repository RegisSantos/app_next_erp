'use client'

import React from 'react';
import Image from "next/image";
import { useFadeToggle } from '@/hooks/useFadeToggle';
import { useShowPass } from '@/hooks/useShowPass';
import { handleNumericInput } from '@/utils/dom';
import { EyeIcon, EyeSlashIcon  } from '@heroicons/react/24/solid';
import Styles from './login.module.css';

export default function Login() {

  const { toggleVisibility } = useFadeToggle();
  const { inputType, showPassword, toggleTextType, resetPasswordType } = useShowPass();
  const logo = (
    <Image
      className="dark:invert mt-2"
      src="/next.svg"
      alt="Next.js logo"
      width={160}
      height={20}
      priority
    />
  );
  
  return (
    <div className="flex justify-center items-center w-screen h-screen bg-lightgray-c font-sans">
      <main>
        <div
          id="container-login"
          className="grid gap-4 justify-items-center items-center border border-gray-400 rounded-md bg-white p-8 text-gray-500
                    transition-opacity duration-700 opacity-100"
          >
          <>
            { logo }
          </>
          <span className="text-2xl font-semibold">Login</span>
          <form action="#" method="POST" id="frmLogin">
              <div className="grid gap-2 text-sm">
                  <fieldset className="border border-gray-500 rounded-md">
                      <legend className="mx-2 px-2">User</legend>
                      <input
                          type="text"
                          name="iUser"
                          id="iUser"
                          className="text-gray-600 focus:outline-none mb-2 mx-4"
                          placeholder={'code or email'}
                          size={32}
                          maxLength={60}
                          required
                      />
                  </fieldset>
                  <fieldset className="relative border border-gray-500 rounded-md">
                      <legend className="mx-2 px-2">Password</legend>
                      { showPassword ? (
                        <EyeIcon
                          className="absolute bg-white w-5 h-5 right-3 cursor-pointer"
                          onClick={ toggleTextType }
                        />
                      ) : (
                        <EyeSlashIcon
                          className="absolute bg-white w-5 h-5 right-3 cursor-pointer"
                          onClick={ toggleTextType }
                        />
                      ) }
                      <input
                          type={ inputType }
                          name="iPass"
                          id="iPass"
                          className="w-full text-gray-600 focus:outline-none mb-1 mx-1 pb-1 px-3 pr-11"
                          placeholder={'your pass'}
                          size={28}
                          maxLength={50}
                          required
                      />
                  </fieldset>
              </div>
              <div className="text-right mt-1 me-3">
                  <span
                    className="cursor-pointer text-md hover:text-yellow-500"
                    onClick={ () => toggleVisibility("container-login", "container-rec-step-1") }
                    >
                      Forgot your password?
                  </span>
              </div>
              <div className="grid items-center justify-items-center text-center mt-4">
                  <input
                      type="submit"
                      name="btnLogin"
                      id="btnLogin"
                      className={ `cursor-pointer rounded-md btn ${ Styles.btnLogin }` }
                      value={'Enter'}
                  />
              </div>
          </form>
        </div>

        <div
          id="container-rec-step-1"
          className="grid gap-4 justify-items-center items-center border border-gray-400 rounded-md bg-white p-8 text-gray-500
                    transition-opacity duration-700 opacity-0 hidden"
          >
          <Image
            className="dark:invert mt-2"
            src="/next.svg"
            alt="Next.js logo"
            width={160}
            height={20}
            priority
          />
          <span className="text-2xl font-semibold">Choose Method</span>
          <form action="#" method="POST" id="frmStep1">
            <div className="grid gap-3 text-sm">
                <fieldset className="border border-gray-500 rounded-md">
                    <legend className="mx-2 px-2">User</legend>
                    <input
                        type="text"
                        name="iUserRec"
                        id="iUserRec"
                        className="text-gray-600 focus:outline-none mb-1 mx-1 pb-1 px-2"
                        placeholder={'your code'}
                        size={33}
                        maxLength={50}
                        onChange={ () => handleNumericInput('iUserRec') }
                        required
                    />
                </fieldset>
                <select
                  name="sMethod"
                  id="sMethod"
                  className={ `border border-gray-500 rounded-md cursor-pointer focus:outline-none ${ Styles.selectLogin }` }
                  required
                >
                  <option value="">--- Method ---</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                </select>
            </div>
          
          <div className="grid gap-2 items-center justify-items-center text-center mt-4">
              <button
                  type="button"
                  name="btnCancelStep1"
                  id="btnCancelStep1"
                  className={ `cursor-pointer rounded-md btn ${ Styles.btnLogin }` }
                  onClick={ () => {
                    toggleVisibility("container-rec-step-1", "container-login");
                    resetPasswordType();
                  } }
              >
                Cancel
              </button>
              <button
                  type="submit"
                  name="btnForwardStep1"
                  id="btnForwardStep1"
                  className={ `cursor-pointer rounded-md btn ${ Styles.btnLogin }` }
                  // onClick={ () => toggleVisibility("container-rec-step-1", "container-login") }
                  // onClick={ () => { validadeInput("container-rec-step-1"); } }
              >
                Next
              </button>
          </div>

          </form>

        </div>

      </main>
    </div>
  );
}
