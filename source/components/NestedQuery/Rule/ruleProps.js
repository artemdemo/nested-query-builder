import PropTypes from 'prop-types';
import NQAtom from '../NQAtom';
import NQRule from '../NQRule';
import NQObject from '../NQObject';
import NQGroup from '../NQGroup';

export const dataProp = PropTypes.oneOfType([
    PropTypes.instanceOf(NQAtom),
    PropTypes.instanceOf(NQRule),
    PropTypes.instanceOf(NQObject),
    PropTypes.instanceOf(NQGroup),
]);
