import React from "react";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-main">
      {/* Hero Section with Background Image and Overlay */}
      <div
        className="h-[450px] bg-cover bg-center flex items-center justify-center text-white relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative text-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Terms of Service
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            At KatchinTech, we provide our clients with outplacement or
            outsourcing services under the following terms and conditions.
          </p>
        </div>
      </div>

      {/* Terms of Service Content */}
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="p-8">
          {/* <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-8">
            Terms of Service for KatchinTech
          </h2> */}

          <h3 className="text-xl md:text-2xl font-semibold mb-4">Recital</h3>
          <p className="mb-4">
            A. KatchinTech provides its clients with outplacement or outsourcing
            services. This includes placement of remote contractors.
          </p>
          <p className="mb-4">
            B. KatchinTech has been asked or is being considered to be asked by
            the client to offer its services to the client for the placement of
            contractors.
          </p>
          <p className="mb-4">
            C. The services will be provided by KatchinTech to the client
            according to the terms and conditions of this service agreement.
          </p>

          <h3 className="text-xl md:text-2xl font-semibold mb-4 mt-8">
            It is agreed as follows:
          </h3>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            1. Definitions & Interpretation
          </h4>
          <p className="mb-4">
            Schedule 1 provides the definitions and interpretations for this
            service agreement.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            2. Agreement - Day To Day Operation
          </h4>
          <p className="mb-4">
            2.1. The terms and conditions on the KatchinTech website provide the
            procedure for day-to-day activities like request for service by the
            client, selecting the KatchinTech employee, and performing other
            day-to-day activities with respect to this contract.
          </p>
          <p className="mb-4">
            2.2. It is acknowledged by the client and agreed upon that the
            nature of this agreement with KatchinTech does not establish any
            form of employment.
          </p>
          <p className="mb-4">
            2.3. The liability for choosing the appropriate KatchinTech employee
            rests with the client. The hiring is done for independent
            contractors on the basis of applicable local guidelines.
          </p>
          <p className="mb-4">
            2.4. The KatchinTech employee does not have any authority to enter
            into contracts on behalf of the client. The agreement does not
            create any partnership between the client and the KatchinTech
            employee.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">3. Duration</h4>
          <p className="mb-4">
            3.1. This agreement will be applicable on a month-to-month basis,
            will commence on the starting date as agreed upon. The agreement
            will continue until terminated in accordance with clause.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">4. Payment</h4>
          <p className="mb-4">
            4.1. The time for payment to be made to KatchinTech is provided in
            schedule 1 and the requisite terms and conditions as on the
            KatchinTech website.
          </p>
          <p className="mb-4">
            4.2. The provisions provided in schedule 1 are a part of and
            operative under this contract.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            5. No KatchinTech Liability
          </h4>
          <p className="mb-4">
            5.1. In case of any loss, damage, costs, or compensation (whether
            direct or indirect) to the client, no liability shall be incurred by
            KatchinTech. The following cases are included:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>
              a) Any delay in introduction of KatchinTech employees by
              KatchinTech.
            </li>
            <li>
              b) The event of non-acceptance of an offer or an assignment by a
              KatchinTech employee.
            </li>
            <li>c) Related to the performance of a KatchinTech employee.</li>
          </ul>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            6. The Client's Indemnity To KatchinTech
          </h4>
          <p className="mb-4">
            6.1. With respect to the following cases of loss or claims, the
            client has to pay indemnity to KatchinTech.
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>
              a) An injury to a KatchinTech employee while performing his/her
              duties for the client.
            </li>
            <li>
              b) Property damage while performance of duties by a KatchinTech
              employee.
            </li>
          </ul>
          <p className="mb-4">
            6.2. If there are any claims made by a KatchinTech employee with
            respect to his/her termination of services, the client has to
            indemnify KatchinTech for the same.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            7. Restriction On Direct Hiring Of KatchinTech Service Employees
          </h4>
          <p className="mb-4">
            7.1. The Client must pay to KatchinTech 15,000.00 USD for each
            KatchinTech employee who has been offered/hired by the client
            directly.
          </p>
          <p className="mb-4">
            7.2. When this contract is terminated, no KatchinTech employee who
            is performing an assignment for the client or has performed an
            assignment for the client in the last 12 months can be offered a
            contract or permanent employment by the client.
          </p>
          <p className="mb-4">
            7.3. KatchinTech employee’s friends, family members, referrals, and
            network cannot be offered work or assignments by KatchinTech clients
            without prior approval.
          </p>
          <p className="mb-4">
            7.4. No information exchange related to payments and pricing between
            KatchinTech and KatchinTech employees shall be permitted.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            8. Intellectual Property
          </h4>
          <p className="mb-4">
            8.1. All material prepared by the KatchinTech employee will be owned
            by the client and any intellectual property rights in any such work
            shall vest in the client.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">9. Privacy</h4>
          <p className="mb-4">
            9. All parties agree that they will handle personal information in
            accordance with the privacy laws.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            10. Confidential Information
          </h4>
          <p className="mb-4">
            10.1. Subject to clause 10.2, the only information that is disclosed
            by any party is that which is required by the law.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            11. Warranties
          </h4>
          <p className="mb-4">
            Both parties represent and warrant to the other party that:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>
              a) There are no actions, claims, proceedings, or investigations
              pending or threatened against it or by it of which it is aware,
              and which may have a material effect on the subject matter of this
              contract.
            </li>
          </ul>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            12. Termination
          </h4>
          <p className="mb-4">
            12.1. A party ("the first party") may immediately (or with effect
            from any later date it may nominate) terminate if:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>
              a) The second party breaches this contract and does not remedy
              such breach within 5 business days.
            </li>
            <li>e) The other party becomes insolvent.</li>
          </ul>
          <p className="mb-4">
            12.2. The client may appoint the KatchinTech employee on a trial
            basis. This is for a minimum of 1 hour and a maximum of 10 days. The
            client can terminate the KatchinTech employee at any time during the
            trial period.
          </p>
          <p className="mb-4">
            12.3. Subject to the client complying with the provisions set out in
            schedule 1, if the client can terminate the full-time employees in
            the following manner:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>
              a. For less than 6 months from his or her appointment, a period of
              30 days notice is required.
            </li>
            <li>
              b. For more than 6 months, a period of 60 days notice is required.
            </li>
          </ul>
          <p className="mb-4">12.6. Upon termination:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>
              (a) The client will return all confidential information back to
              KatchinTech.
            </li>
          </ul>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            13. Acceptance
          </h4>
          <p className="mb-4">
            The client accepts the terms as set out within the terms and
            conditions on KatchinTech's website.
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>(a) The client making a request for services; or</li>
            <li>
              (b) The client appointing KatchinTech to provide services to the
              client; or
            </li>
            <li>(c) The client selecting a KatchinTech employee; or</li>
            <li>
              (d) The client making a payment of any amounts listed within
              schedule 1, including but not limited to set up fees, monthly fees
              and/or any payment of KatchinTech invoices (whichever is the
              earliest); or
            </li>
            <li>(e) The client indicating its acceptance</li>
          </ul>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            14. Duty of Confidentiality
          </h4>
          <p className="mb-4">
            a. KatchinTech and the KatchinTech employee acknowledge that while
            working for the client, they may have access to confidential
            information of the client.
          </p>
          <p className="mb-4">
            b. KatchinTech and the KatchinTech employee undertake not to
            disclose or use this information to any third parties.
          </p>

          <h4 className="text-lg md:text-xl font-semibold mb-4">
            Schedule 1 Fee Structure
          </h4>
          <h5 className="text-md md:text-lg font-semibold mb-4">
            Regular Billing System
          </h5>
          <p className="mb-4">
            1. If the client selects and appoints a KatchinTech employee, the
            client must use the regular billing system.
          </p>
          <p className="mb-4">
            2. The client must pay KatchinTech for the services in advance by
            using either of the following 2 options:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>(a) Prepaid payments</li>
            <li>(b) Regular monthly payments</li>
          </ul>
          <p className="mb-4">Via</p>
          <ul className="list-disc pl-6 mb-4">
            <li>- Credit card online payment</li>
            <li>- Direct debit of credit cards and bank accounts</li>
            <li>- Electronic fund transfer</li>
          </ul>
          <p className="mb-4">
            3. Each payment is to be made in advance or on an agreed fixed
            monthly date.
          </p>
          <p className="mb-4">
            4. The clients can make payments via electronic fund transfer (EFT)
            into KatchinTech's INR bank accounts.
          </p>
          <p className="mb-4">
            5. If there is any overtime payments due, the amount of overtime is
            chargeable to the client will be included in the following month's
            invoice.
          </p>
          <p className="mb-4">
            6. The client at any time may request a refund of the amount held
            with a 2-week refund processing period.
          </p>

          <h5 className="text-md md:text-lg font-semibold mb-4">
            Insufficient Funds
          </h5>
          <p className="mb-4">7. If:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>(a) the available balance falls below zero; or</li>
            <li>
              (b) The client does not pay on time under the prepaid payment
              option and/or the regular monthly payment option,
            </li>
          </ul>
          <p className="mb-4">
            KatchinTech is entitled to suspend the services of the KatchinTech
            employee for a period of 5 business days ("Suspension Period").
          </p>
          <p className="mb-4">
            8. During the suspension period, the client must pay to KatchinTech
            any amount in arrears, else the contract shall be terminated.
          </p>

          <h5 className="text-md md:text-lg font-semibold mb-4">Holidays</h5>
          <p className="mb-4">
            1. The KatchinTech employee is entitled to request for leaves on
            public holidays of his or her location.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
